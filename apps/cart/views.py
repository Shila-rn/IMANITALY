
from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import serializers, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from apps.products.models import ProductVariant

from .models import Cart, CartItem
from .serializers import (
    CartSerializer,
    CartItemSerializer,
    AddCartItemSerializer,
)


class CartAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        cart = Cart.objects.prefetch_related(
            'items__variant__product',
        ).get(pk=cart.pk)

        serializer = CartSerializer(cart)

        return Response(
            serializer.data,
            status=status.HTTP_200_OK,
        )


class AddCartItemAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = AddCartItemSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        variant_id = serializer.validated_data['variant_id']
        quantity = serializer.validated_data['quantity']

        with transaction.atomic():

            variant = get_object_or_404(
                ProductVariant.objects.select_for_update().select_related(
                    'product'
                ),
                pk=variant_id,
                is_active=True,
                product__is_active=True,
            )

            cart, created = Cart.objects.get_or_create(
                user=request.user
            )

            cart = Cart.objects.select_for_update().get(pk=cart.pk)

            cart_item = CartItem.objects.select_for_update().filter(
                cart=cart,
                variant=variant,
            ).first()

            current_quantity = cart_item.quantity if cart_item else 0
            new_quantity = current_quantity + quantity

            if new_quantity > variant.stock:
                return Response(
                    {
                        'detail': 'تعداد درخواستی بیشتر از موجودی محصول است.',
                        'available_stock': variant.stock,
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if cart_item:
                cart_item.quantity = new_quantity
                cart_item.save(
                    update_fields=['quantity', 'updated_at']
                )
            else:
                cart_item = CartItem.objects.create(
                    cart=cart,
                    variant=variant,
                    quantity=quantity,
                )

            cart.save(update_fields=['updated_at'])

        response_serializer = CartItemSerializer(cart_item)

        return Response(
            response_serializer.data,
            status=status.HTTP_200_OK,
        )


class CartItemDetailAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, item_id):

        if 'quantity' not in request.data:
            return Response(
                {'quantity': 'این فیلد الزامی است.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        quantity_field = serializers.IntegerField(min_value=1)

        try:
            quantity = quantity_field.run_validation(
                request.data['quantity']
            )
        except serializers.ValidationError as exc:
            return Response(
                {'quantity': exc.detail},
                status=status.HTTP_400_BAD_REQUEST,
            )

        with transaction.atomic():

            cart_item = get_object_or_404(
                CartItem.objects.select_for_update().select_related(
                    'cart',
                    'variant__product',
                ),
                pk=item_id,
                cart__user=request.user,
            )

            variant = cart_item.variant

            if not variant.is_active or not variant.product.is_active:
                return Response(
                    {'detail': 'این محصول دیگر قابل خرید نیست.'},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if quantity > variant.stock:
                return Response(
                    {
                        'detail': 'تعداد درخواستی بیشتر از موجودی محصول است.',
                        'available_stock': variant.stock,
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            cart_item.quantity = quantity
            cart_item.save(
                update_fields=['quantity', 'updated_at']
            )

            cart_item.cart.save(update_fields=['updated_at'])

        return Response(
            CartItemSerializer(cart_item).data,
            status=status.HTTP_200_OK,
        )

    def delete(self, request, item_id):

        cart_item = get_object_or_404(
            CartItem.objects.select_related('cart'),
            pk=item_id,
            cart__user=request.user,
        )

        cart = cart_item.cart
        cart_item.delete()

        cart.save(update_fields=['updated_at'])

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


class ClearCartAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request):

        cart = get_object_or_404(
            Cart,
            user=request.user,
        )

        cart.items.all().delete()

        cart.save(update_fields=['updated_at'])

        return Response(
            {'detail': 'سبد خرید خالی شد.'},
            status=status.HTTP_200_OK,
        )
