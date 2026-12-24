from django.core.validators import RegexValidator
from rest_framework import serializers
from .models import Order, OrderItem


class CheckoutSerializer(serializers.ModelSerializer):
    phone = serializers.CharField(validators=[RegexValidator(r'^09[0-9]{9}$', 'شماره موبایل نامعتبر است.')])
    postal_code = serializers.CharField(validators=[RegexValidator(r'^[0-9]{10}$', 'کد پستی نامعتبر است.')])

    class Meta:
        model = Order
        fields = ('full_name', 'phone', 'province', 'city', 'address', 'postal_code', 'note')


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ('id', 'product_name', 'sku', 'color', 'size', 'unit_price', 'quantity')


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ('id', 'status', 'total_price', 'ref_number', 'paid_at', 'full_name', 'phone',
                  'province', 'city', 'address', 'postal_code', 'note', 'created_at', 'items')