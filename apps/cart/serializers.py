
from rest_framework import serializers

from .models import Cart, CartItem


class CartItemSerializer(serializers.ModelSerializer):

    variant_id = serializers.IntegerField(
        source='variant.id',
        read_only=True,
    )

    product_name = serializers.CharField(
        source='variant.product.name',
        read_only=True,
    )

    product_slug = serializers.CharField(
        source='variant.product.slug',
        read_only=True,
    )

    sku = serializers.CharField(
        source='variant.sku',
        read_only=True,
    )

    original_price = serializers.DecimalField(
        source='variant.price',
        max_digits=14,
        decimal_places=0,
        read_only=True,
    )

    unit_price = serializers.DecimalField(
        max_digits=14,
        decimal_places=0,
        read_only=True,
    )

    line_total = serializers.DecimalField(
        max_digits=18,
        decimal_places=0,
        read_only=True,
    )

    available_stock = serializers.IntegerField(
        source='variant.stock',
        read_only=True,
    )

    is_available = serializers.SerializerMethodField()

    class Meta:
        model = CartItem

        fields = (
            'id',
            'variant_id',
            'product_name',
            'product_slug',
            'sku',
            'original_price',
            'unit_price',
            'quantity',
            'line_total',
            'available_stock',
            'is_available',
            'created_at',
            'updated_at',
        )

        read_only_fields = fields

    def get_is_available(self, obj):

        return (
            obj.variant.is_active
            and obj.variant.product.is_active
            and obj.variant.stock >= obj.quantity
        )


class CartSerializer(serializers.ModelSerializer):

    items = CartItemSerializer(
        many=True,
        read_only=True,
    )

    total_quantity = serializers.IntegerField(
        read_only=True,
    )

    subtotal = serializers.DecimalField(
        max_digits=18,
        decimal_places=0,
        read_only=True,
    )

    class Meta:
        model = Cart

        fields = (
            'id',
            'items',
            'total_quantity',
            'subtotal',
            'created_at',
            'updated_at',
        )

        read_only_fields = fields


class AddCartItemSerializer(serializers.Serializer):

    variant_id = serializers.IntegerField(min_value=1)

    quantity = serializers.IntegerField(
        min_value=1,
        default=1,
    )
