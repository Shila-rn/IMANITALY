
from django.contrib import admin
from django import forms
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


# =====================================
# Category
# =====================================

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'parent',
        'is_active',
        'sort_order',
        'created_at',
    )

    list_filter = ('is_active', 'created_at')
    search_fields = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}
    ordering = ('sort_order', 'name')


# =====================================
# Brand
# =====================================

@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'is_active', 'created_at')
    list_filter = ('is_active',)
    search_fields = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


# =====================================
# Product Images Inline
# =====================================

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = (
        'image',
        'alt_text',
        'is_primary',
        'sort_order',
    )


# =====================================
# Variant Attributes Inline
# =====================================

class VariantAttributeInline(admin.TabularInline):
    model = VariantAttribute
    extra = 1
    fields = ('attribute', 'value')


# =====================================
# Variant Images Inline
# =====================================

class VariantImageInline(admin.TabularInline):
    model = VariantImage
    extra = 1
    fields = (
        'image',
        'alt_text',
        'is_primary',
        'sort_order',
    )


# =====================================
# Product Variants Inline
# =====================================
class ProductVariantForm(forms.ModelForm):
    class Meta:
        model = ProductVariant
        fields = '__all__'
        widgets = {'color_code': forms.TextInput(attrs={'type': 'color'})}


class ProductVariantInline(admin.StackedInline):
    model = ProductVariant
    extra = 1
    show_change_link = True
    readonly_fields = ('created_at', 'updated_at')

    form = ProductVariantForm
    fields = (
        'sku', 'color', 'color_code', 'size',
        'price', 'discount_type', 'discount_value',
        'stock', 'is_active', 'created_at', 'updated_at',
    )

    


# =====================================
# Product
# =====================================

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'category',
        'brand',
        'is_active',
        'is_featured',
        'created_at',
    )

    list_filter = (
        'is_active',
        'is_featured',
        'category',
        'brand',
    )

    search_fields = (
        'name',
        'slug',
        'description',
        'brand__name',
    )

    prepopulated_fields = {'slug': ('name',)}

    readonly_fields = ('created_at', 'updated_at')

    inlines = [
        ProductImageInline,
        ProductVariantInline,
    ]



@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    form = ProductVariantForm
    list_display = ('sku', 'product', 'price', 'stock', 'is_active')
    search_fields = ('sku', 'product__name')
    inlines = [VariantAttributeInline, VariantImageInline]


@admin.register(Attribute)
class AttributeAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}


@admin.register(AttributeValue)
class AttributeValueAdmin(admin.ModelAdmin):
    list_display = ('attribute', 'value')