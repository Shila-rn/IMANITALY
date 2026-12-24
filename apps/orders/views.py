import requests
from django.conf import settings
from django.db import transaction
from django.shortcuts import redirect
from django.utils import timezone
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.cart.models import Cart, CartItem
from apps.products.models import ProductVariant
from . import zibal
from .models import Order, OrderItem
from .serializers import CheckoutSerializer, OrderSerializer


class CheckoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        cart = Cart.objects.filter(user=request.user).first()
        items = list(cart.items.select_related('variant__product')) if cart else []
        if not items:
            return Response({'detail': 'سبد خرید خالی است.'}, status=400)

        for item in items:
            v = item.variant
            if not v.is_active or not v.product.is_active or v.stock < item.quantity:
                return Response({'detail': f'موجودی «{v.product.name}» کافی نیست.'}, status=400)

        with transaction.atomic():
            order = Order.objects.create(
                user=request.user,
                total_price=sum(i.line_total for i in items),
                **serializer.validated_data,
            )
            OrderItem.objects.bulk_create([
                OrderItem(
                    order=order, variant=i.variant, product_name=i.variant.product.name,
                    sku=i.variant.sku, color=i.variant.color, size=i.variant.size,
                    unit_price=i.unit_price, quantity=i.quantity,
                ) for i in items
            ])

        try:
            data = zibal.call(
                'request',
                amount=int(order.total_price) * 10,  # تومان به ریال
                callbackUrl=settings.PAYMENT_CALLBACK_URL,
                orderId=str(order.id),
                mobile=order.phone,
            )
        except (requests.RequestException, ValueError):
            data = {}

        if data.get('result') != 100:
            order.status = Order.Status.CANCELLED
            order.save(update_fields=['status'])
            return Response({'detail': f"خطا در اتصال به درگاه: {data.get('message', '')}"}, status=502)

        order.track_id = data['trackId']
        order.save(update_fields=['track_id'])
        return Response({'id': order.id, 'payment_url': zibal.start_url(order.track_id)}, status=201)


class PaymentCallbackAPIView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        track_id = request.query_params.get('trackId', '')
        order_id = None
        if track_id.isdigit():
            try:
                order_id = self.verify(int(track_id))
            except (requests.RequestException, ValueError):
                pass
        query = f'payment=success&order={order_id}' if order_id else 'payment=failed'
        return redirect(f'{settings.FRONTEND_URL}/?{query}')

    @transaction.atomic
    def verify(self, track_id):
        order = Order.objects.select_for_update().filter(track_id=track_id).first()
        if not order:
            return None
        if order.paid_at:
            return order.id

        items = list(order.items.all())
        variants = {
            v.pk: v for v in ProductVariant.objects.select_for_update()
            .filter(pk__in=[i.variant_id for i in items]).order_by('pk')
        }
        # اگر موجودی تمام شده، پرداخت را تأیید نمی‌کنیم
        if any(variants[i.variant_id].stock < i.quantity for i in items):
            return None

        # فقط به پاسخ خود زیبال اعتماد می‌کنیم، نه پارامترهای آدرس
        data = zibal.call('verify', trackId=track_id)
        if data.get('result') == 201:  # قبلاً تأیید شده
            data = zibal.call('inquiry', trackId=track_id)
        if (data.get('result') != 100
                or data.get('status', 1) != 1
                or data.get('amount') != int(order.total_price) * 10):
            return None

        for item in items:
            v = variants[item.variant_id]
            v.stock -= item.quantity
            v.save(update_fields=['stock', 'updated_at'])

        order.status = Order.Status.PAID
        order.paid_at = timezone.now()
        order.ref_number = str(data.get('refNumber') or '')
        order.save(update_fields=['status', 'paid_at', 'ref_number'])
        CartItem.objects.filter(cart__user=order.user, variant_id__in=variants).delete()
        return order.id


class OrderListAPIView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')


class OrderDetailAPIView(generics.RetrieveAPIView):
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Order.objects.filter(user=self.request.user).prefetch_related('items')