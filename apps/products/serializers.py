
from rest_framework import serializers
from decimal import Decimal
from .models import (
    Category,
    Brand,
    Product,
    ProductImage,
    Attribute,
    AttributeValue,
    ProductVariant,
    VariantAttribute,
    VariantImage,
)


# ---------------------------------
# Category
# ---------------------------------

class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = (
            'id',
            'name',
            'slug',
            'parent',
            'description',
            'image',
        )


# ---------------------------------
# Brand
# ---------------------------------

class BrandSerializer(serializers.ModelSerializer):

    class Meta:
        model = Brand
        fields = (
            'id',
            'name',
            'slug',
            'description',
            'logo',
        )


# ---------------------------------
# Product Images
# ---------------------------------

class ProductImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductImage
        fields = (
            'id',
            'image',
            'alt_text',
            'is_primary',
            'sort_order',
        )


# ---------------------------------
# Variant Images
# ---------------------------------

class VariantImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = VariantImage
        fields = (
            'id',
            'image',
            'alt_text',
            'is_primary',
            'sort_order',
        )


# ---------------------------------
# Variant Attributes
# ---------------------------------

class VariantAttributeSerializer(serializers.ModelSerializer):
    attribute_name = serializers.CharField(source='attribute.name', read_only=True)
    attribute_slug = serializers.CharField(source='attribute.slug', read_only=True)
    value = serializers.CharField(source='value.value', read_only=True)

    class Meta:
        model = VariantAttribute
        fields = ('id', 'attribute_name', 'attribute_slug', 'value')

# ---------------------------------
# Product Variants
# ---------------------------------

class ProductVariantSerializer(serializers.ModelSerializer):

    final_price = serializers.DecimalField(
        max_digits=14,
        decimal_places=0,
        read_only=True
    )

    attributes = VariantAttributeSerializer(
        many=True,
        read_only=True
    )

    images = VariantImageSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = ProductVariant
        fields = (
            'id',
            'sku',
            'price',
            'discount_type',
            'discount_value',
            'final_price',
            'stock',
            'is_active',
            'attributes',
            'images',
            'color',
            'color_code',
            'size',
        )


# ---------------------------------
# Product List
# ---------------------------------

class ProductListSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    primary_image = serializers.SerializerMethodField()
    price = serializers.SerializerMethodField()
    original_price = serializers.SerializerMethodField()
    is_available = serializers.SerializerMethodField()
    default_variant_id = serializers.SerializerMethodField()
    variants_count = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = (
            'id', 'name', 'slug', 'short_description', 'category', 'brand',
            'primary_image', 'is_featured', 'price', 'original_price',
            'is_available', 'default_variant_id', 'variants_count',
        )

    def _cheapest(self, obj):
        # variants در view فقط فعال‌ها prefetch شده‌اند
        variants = list(obj.variants.all())
        in_stock = [v for v in variants if v.stock > 0]
        return min(in_stock or variants, key=lambda v: v.final_price, default=None)

    def get_price(self, obj):
        v = self._cheapest(obj)
        return str(v.final_price) if v else None

    def get_original_price(self, obj):
        v = self._cheapest(obj)
        return str(v.price) if v and v.final_price < v.price else None

    def get_is_available(self, obj):
        return any(v.stock > 0 for v in obj.variants.all())

    def get_default_variant_id(self, obj):
        v = self._cheapest(obj)
        return v.id if v else None

    def get_variants_count(self, obj):
        return len(obj.variants.all())

    def get_primary_image(self, obj):
        images = list(obj.images.all())
        image = next((i for i in images if i.is_primary), images[0] if images else None)
        if image is None:
            return None
        request = self.context.get('request')
        return request.build_absolute_uri(image.image.url) if request else image.image.url


# ---------------------------------
# Product Detail
# ---------------------------------

class ProductDetailSerializer(serializers.ModelSerializer):

    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)

    images = ProductImageSerializer(
        many=True,
        read_only=True
    )

    variants = ProductVariantSerializer(
        many=True,
        read_only=True
    )

    class Meta:
        model = Product
        fields = (
            'id',
            'name',
            'slug',
            'short_description',
            'description',
            'category',
            'brand',
            'images',
            'variants',
            'is_featured',
            'created_at',
        )


class ProductWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = Product
        fields = (
            'id',
            'name',
            'slug',
            'category',
            'brand',
            'short_description',
            'description',
            'is_active',
            'is_featured',
        )
        read_only_fields = ('id',)


class ProductVariantWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductVariant
        fields = (
            'id',
            'sku',
            'price',
            'discount_type',
            'discount_value',
            'stock',
            'is_active',
            'color',
            'color_code',
            'size',
        )
        read_only_fields = ('id',)

    def validate(self, attrs):

        instance = self.instance

        price = attrs.get(
            'price',
            instance.price if instance else None
        )

        discount_type = attrs.get(
            'discount_type',
            instance.discount_type if instance else ProductVariant.DiscountType.NONE
        )

        discount_value = attrs.get(
            'discount_value',
            instance.discount_value if instance else Decimal('0')
        )

        if price is None:
            raise serializers.ValidationError({
                'price': 'Price is required.'
            })

        if discount_type == ProductVariant.DiscountType.NONE:

            if discount_value != Decimal('0'):
                raise serializers.ValidationError({
                    'discount_value': 'Discount must be zero when discount type is none.'
                })

        elif discount_type == ProductVariant.DiscountType.PERCENT:

            if not Decimal('0') < discount_value <= Decimal('100'):
                raise serializers.ValidationError({
                    'discount_value': 'Percentage must be greater than 0 and at most 100.'
                })

        elif discount_type == ProductVariant.DiscountType.FIXED:

            if not Decimal('0') <= discount_value <= price:
                raise serializers.ValidationError({
                    'discount_value': 'Fixed discount cannot exceed the product price.'
                })

        return attrs


class VariantAttributeWriteSerializer(serializers.ModelSerializer):

    attribute_name = serializers.CharField(
        source='attribute.name',
        read_only=True
    )

    value_text = serializers.CharField(
        source='value.value',
        read_only=True
    )

    class Meta:
        model = VariantAttribute
        fields = (
            'id',
            'attribute',
            'attribute_name',
            'value',
            'value_text',
        )
        read_only_fields = (
            'id',
            'attribute_name',
            'value_text',
        )

    def validate(self, attrs):

        attribute = attrs.get(
            'attribute',
            self.instance.attribute if self.instance else None
        )

        value = attrs.get(
            'value',
            self.instance.value if self.instance else None
        )

        if attribute and value and value.attribute_id != attribute.id:
            raise serializers.ValidationError({
                'value': 'این مقدار متعلق به ویژگی انتخاب‌شده نیست.'
            })

        return attrs



class ProductImageWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = ProductImage
        fields = (
            'id',
            'image',
            'alt_text',
            'is_primary',
            'sort_order',
        )
        read_only_fields = ('id',)


class VariantImageWriteSerializer(serializers.ModelSerializer):

    class Meta:
        model = VariantImage
        fields = (
            'id',
            'image',
            'alt_text',
            'is_primary',
            'sort_order',
        )
        read_only_fields = ('id',)
