
from django.db import models
from decimal import Decimal, ROUND_HALF_UP
from django.core.exceptions import ValidationError


class Attribute(models.Model):

    name = models.CharField(max_length=100, unique=True)

    slug = models.SlugField(max_length=120, unique=True)

    class Meta:
        verbose_name = 'Attribute'
        verbose_name_plural = 'Attributes'

    def __str__(self):
        return self.name


class AttributeValue(models.Model):

    attribute = models.ForeignKey(
        Attribute,
        on_delete=models.CASCADE,
        related_name='values'
    )

    value = models.CharField(max_length=100)

    class Meta:
        verbose_name = 'Attribute Value'
        verbose_name_plural = 'Attribute Values'
        constraints = [
            models.UniqueConstraint(
                fields=['attribute', 'value'],
                name='unique_attribute_value'
            )
        ]

    def __str__(self):
        return f'{self.attribute.name}: {self.value}'


class Category(models.Model):

    name = models.CharField(
        max_length=150,
        verbose_name='Category name'
    )

    slug = models.SlugField(
        max_length=180,
        unique=True,
        verbose_name='URL slug'
    )

    parent = models.ForeignKey(
        'self',
        on_delete=models.PROTECT,
        null=True,
        blank=True,
        related_name='children',
        verbose_name='Parent category'
    )

    description = models.TextField(
        blank=True,
        verbose_name='Description'
    )

    image = models.ImageField(
        upload_to='categories/',
        null=True,
        blank=True,
        verbose_name='Category image'
    )

    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name='Active'
    )

    sort_order = models.PositiveSmallIntegerField(
        default=0,
        verbose_name='Display order'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Category'
        verbose_name_plural = 'Categories'
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name

class Brand(models.Model):

    name = models.CharField(max_length=150, unique=True)

    slug = models.SlugField(max_length=180, unique=True)

    description = models.TextField(blank=True)

    logo = models.ImageField(
        upload_to='brands/',
        null=True,
        blank=True
    )

    is_active = models.BooleanField(default=True, db_index=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Brand'
        verbose_name_plural = 'Brands'

    def __str__(self):
        return self.name

class Product(models.Model):

    name = models.CharField(
        max_length=250,
        verbose_name='Product name'
    )

    slug = models.SlugField(
        max_length=280,
        unique=True,
        verbose_name='URL slug'
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='products',
        verbose_name='Category'
    )

    brand = models.ForeignKey(
        Brand,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='products',
        verbose_name='Brand'
    )

    short_description = models.CharField(
        max_length=500,
        blank=True,
        verbose_name='Short description'
    )

    description = models.TextField(
        blank=True,
        verbose_name='Full description'
    )

    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name='Active'
    )

    is_featured = models.BooleanField(
        default=False,
        db_index=True,
        verbose_name='Featured product'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        verbose_name = 'Product'
        verbose_name_plural = 'Products'
        ordering = ['-created_at']

    def __str__(self):
        return self.name



class ProductImage(models.Model):

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='images'
    )

    image = models.ImageField(
        upload_to='products/',
        verbose_name='Product image'
    )

    alt_text = models.CharField(
        max_length=250,
        blank=True,
        verbose_name='Alternative text'
    )

    is_primary = models.BooleanField(
        default=False,
        verbose_name='Primary image'
    )

    sort_order = models.PositiveSmallIntegerField(
        default=0,
        verbose_name='Display order'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    class Meta:
        verbose_name = 'Product image'
        verbose_name_plural = 'Product images'
        ordering = ['sort_order', 'id']

        constraints = [
            models.UniqueConstraint(
                fields=['product'],
                condition=models.Q(is_primary=True),
                name='unique_primary_product_image',
            ),
        ]

    def __str__(self):
        return f'{self.product.name} - Image {self.id}'



class ProductVariant(models.Model):

    class DiscountType(models.TextChoices):
        NONE = 'none', 'No discount'
        PERCENT = 'percent', 'Percentage'
        FIXED = 'fixed', 'Fixed amount'

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='variants'
    )

    sku = models.CharField(max_length=100, unique=True)

    price = models.DecimalField(
        max_digits=14,
        decimal_places=0
    )

    discount_type = models.CharField(
        max_length=10,
        choices=DiscountType.choices,
        default=DiscountType.NONE
    )

    color = models.CharField('Color name', max_length=50, blank=True)
    color_code = models.CharField('Color', max_length=7, default='#000000')
    size = models.CharField(max_length=30, blank=True)

    discount_value = models.DecimalField(
        max_digits=14,
        decimal_places=2,
        default=0
    )

    stock = models.PositiveIntegerField(default=0)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Product Variant'
        verbose_name_plural = 'Product Variants'
        ordering = ['id']

        constraints = [
            models.CheckConstraint(
                condition=models.Q(price__gt=0),
                name='variant_price_positive'
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(
                        discount_type='none',
                        discount_value=0
                    )
                    |
                    models.Q(
                        discount_type='percent',
                        discount_value__gt=0,
                        discount_value__lte=100
                    )
                    |
                    models.Q(
                        discount_type='fixed',
                        discount_value__gte=0,
                        discount_value__lte=models.F('price')
                    )
                ),
                name='valid_variant_discount'
            )
        ]

    def clean(self):
        super().clean()

        if self.discount_type == self.DiscountType.NONE:
            if self.discount_value != 0:
                raise ValidationError({
                    'discount_value': 'Discount must be zero.'
                })

        elif self.discount_type == self.DiscountType.PERCENT:
            if not 0 < self.discount_value <= 100:
                raise ValidationError({
                    'discount_value': 'Percentage must be between 0 and 100.'
                })

        elif self.discount_type == self.DiscountType.FIXED:
            if not 0 <= self.discount_value <= self.price:
                raise ValidationError({
                    'discount_value': 'Discount cannot exceed the product price.'
                })

    @property
    def final_price(self):
        if self.discount_type == self.DiscountType.PERCENT:
            discount = self.price * self.discount_value / Decimal('100')

        elif self.discount_type == self.DiscountType.FIXED:
            discount = self.discount_value

        else:
            discount = Decimal('0')

        discount = discount.quantize(
            Decimal('1'),
            rounding=ROUND_HALF_UP
        )

        return max(Decimal('0'), self.price - discount)

    def __str__(self):
        return f'{self.product.name} - {self.sku}'


class VariantAttribute(models.Model):

    variant = models.ForeignKey(
        ProductVariant,
        on_delete=models.CASCADE,
        related_name='attributes'
    )

    attribute = models.ForeignKey(
        Attribute,
        on_delete=models.PROTECT,
        related_name='variant_attributes'
    )

    value = models.ForeignKey(
        AttributeValue,
        on_delete=models.PROTECT,
        related_name='variant_attributes'
    )

    class Meta:
        verbose_name = 'Variant Attribute'
        verbose_name_plural = 'Variant Attributes'

        constraints = [
            models.UniqueConstraint(
                fields=['variant', 'attribute'],
                name='unique_variant_attribute'
            )
        ]

    
    def clean(self):
        super().clean()

        if self.attribute_id and self.value_id:

            if self.value.attribute_id != self.attribute_id:
                raise ValidationError({
                    'value': 'مقدار انتخاب‌شده متعلق به این ویژگی نیست.'
                })


    def __str__(self):
        return f'{self.variant.sku} - {self.attribute.name}: {self.value.value}'


class VariantImage(models.Model):

    variant = models.ForeignKey(
        ProductVariant,
        on_delete=models.CASCADE,
        related_name='images'
    )

    image = models.ImageField(
        upload_to='products/variants/'
    )

    alt_text = models.CharField(
        max_length=250,
        blank=True
    )

    is_primary = models.BooleanField(default=False)

    sort_order = models.PositiveSmallIntegerField(default=0)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name = 'Variant Image'
        verbose_name_plural = 'Variant Images'
        ordering = ['sort_order', 'id']


        constraints = [
            models.UniqueConstraint(
                fields=['variant'],
                condition=models.Q(is_primary=True),
                name='unique_primary_variant_image',
            ),
        ]

    def __str__(self):
        return f'{self.variant.sku} - Image {self.id}'


