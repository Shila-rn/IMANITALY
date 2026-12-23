
from rest_framework import generics
from rest_framework.filters import SearchFilter, OrderingFilter
from django.db.models import Prefetch
from .models import ProductVariant
from .models import Product, Category, Brand
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAdminUser
from rest_framework.generics import CreateAPIView, UpdateAPIView
from .filters import ProductFilter
from .models import ProductVariant
from .serializers import (
    ProductWriteSerializer,
    ProductVariantWriteSerializer,
)
from .serializers import (
    ProductListSerializer,
    ProductDetailSerializer,
    CategorySerializer,
    BrandSerializer,
)

from django.db import transaction

from rest_framework.parsers import MultiPartParser, FormParser

from rest_framework.generics import (
    ListCreateAPIView,
    RetrieveUpdateDestroyAPIView,
)

from .models import (
    ProductImage,
    VariantImage,
    VariantAttribute,
)

from .serializers import (
    VariantAttributeWriteSerializer,
    ProductImageWriteSerializer,
    VariantImageWriteSerializer,
)

# ---------------------------------
# Product List
# ---------------------------------


class ProductListView(generics.ListAPIView):

    serializer_class = ProductListSerializer

    filterset_class = ProductFilter

    search_fields = [
        'name',
        'short_description',
        'description',
        'brand__name',
        'category__name',
    ]

    ordering_fields = [
        'created_at',
        'name',
    ]

    ordering = ['-created_at']

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True
        ).select_related(
            'category',
            'brand',
        ).prefetch_related(
            'images',
            Prefetch('variants', queryset=ProductVariant.objects.filter(is_active=True)),
        ).distinct()



# ---------------------------------
# Product Detail
# ---------------------------------

class ProductDetailView(generics.RetrieveAPIView):

    serializer_class = ProductDetailSerializer

    lookup_field = 'slug'

    
    def get_queryset(self):

        active_variants = ProductVariant.objects.filter(
            is_active=True
        ).prefetch_related(
            'attributes__attribute',
            'attributes__value',
            'images',
        )

        return Product.objects.filter(
            is_active=True
        ).select_related(
            'category',
            'brand',
        ).prefetch_related(
            'images',
            Prefetch(
                'variants',
                queryset=active_variants,
            ),
        )



# ---------------------------------
# Category List
# ---------------------------------

class CategoryListView(generics.ListAPIView):

    serializer_class = CategorySerializer

    queryset = Category.objects.filter(
        is_active=True
    ).order_by(
        'sort_order',
        'name',
    )


# ---------------------------------
# Brand List
# ---------------------------------

class BrandListView(generics.ListAPIView):

    serializer_class = BrandSerializer

    queryset = Brand.objects.filter(
        is_active=True
    ).order_by(
        'name',
    )



# ---------------------------------
# Product Create
# ---------------------------------

class ProductCreateView(CreateAPIView):

    queryset = Product.objects.all()
    serializer_class = ProductWriteSerializer
    permission_classes = [IsAdminUser]


# ---------------------------------
# Product Update
# ---------------------------------

class ProductUpdateView(UpdateAPIView):

    queryset = Product.objects.all()
    serializer_class = ProductWriteSerializer
    permission_classes = [IsAdminUser]
    lookup_field = 'slug'


# ---------------------------------
# Product Variant Create
# ---------------------------------

class ProductVariantCreateView(CreateAPIView):

    serializer_class = ProductVariantWriteSerializer
    permission_classes = [IsAdminUser]

    def perform_create(self, serializer):

        product = get_object_or_404(
            Product,
            slug=self.kwargs['product_slug']
        )

        serializer.save(product=product)


# ---------------------------------
# Product Variant Update
# ---------------------------------

class ProductVariantUpdateView(UpdateAPIView):

    serializer_class = ProductVariantWriteSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):

        return ProductVariant.objects.filter(
            product__slug=self.kwargs['product_slug']
        )



# =================================
# Variant Attributes
# =================================

class VariantAttributeListCreateView(ListCreateAPIView):

    serializer_class = VariantAttributeWriteSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):

        return VariantAttribute.objects.filter(
            variant_id=self.kwargs['variant_id'],
            variant__product__slug=self.kwargs['product_slug'],
        ).select_related(
            'attribute',
            'value',
        )

    def perform_create(self, serializer):

        variant = get_object_or_404(
            ProductVariant,
            pk=self.kwargs['variant_id'],
            product__slug=self.kwargs['product_slug'],
        )

        serializer.save(variant=variant)


class VariantAttributeDetailView(RetrieveUpdateDestroyAPIView):

    serializer_class = VariantAttributeWriteSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):

        return VariantAttribute.objects.filter(
            variant_id=self.kwargs['variant_id'],
            variant__product__slug=self.kwargs['product_slug'],
        ).select_related(
            'attribute',
            'value',
        )


# =================================
# Product Images
# =================================

class ProductImageListCreateView(ListCreateAPIView):

    serializer_class = ProductImageWriteSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        return ProductImage.objects.filter(
            product__slug=self.kwargs['product_slug']
        )

    def perform_create(self, serializer):

        product = get_object_or_404(
            Product,
            slug=self.kwargs['product_slug'],
        )

        with transaction.atomic():

            if serializer.validated_data.get('is_primary', False):
                ProductImage.objects.filter(
                    product=product,
                    is_primary=True,
                ).update(is_primary=False)

            serializer.save(product=product)


class ProductImageDetailView(RetrieveUpdateDestroyAPIView):

    serializer_class = ProductImageWriteSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        return ProductImage.objects.filter(
            product__slug=self.kwargs['product_slug']
        )

    def perform_update(self, serializer):

        with transaction.atomic():

            product = self.get_object().product

            if serializer.validated_data.get('is_primary', False):
                ProductImage.objects.filter(
                    product=product,
                    is_primary=True,
                ).exclude(
                    pk=self.get_object().pk
                ).update(is_primary=False)

            serializer.save()


# =================================
# Variant Images
# =================================

class VariantImageListCreateView(ListCreateAPIView):

    serializer_class = VariantImageWriteSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        return VariantImage.objects.filter(
            variant_id=self.kwargs['variant_id'],
            variant__product__slug=self.kwargs['product_slug'],
        )

    def perform_create(self, serializer):

        variant = get_object_or_404(
            ProductVariant,
            pk=self.kwargs['variant_id'],
            product__slug=self.kwargs['product_slug'],
        )

        with transaction.atomic():

            if serializer.validated_data.get('is_primary', False):
                VariantImage.objects.filter(
                    variant=variant,
                    is_primary=True,
                ).update(is_primary=False)

            serializer.save(variant=variant)


class VariantImageDetailView(RetrieveUpdateDestroyAPIView):

    serializer_class = VariantImageWriteSerializer
    permission_classes = [IsAdminUser]
    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        return VariantImage.objects.filter(
            variant_id=self.kwargs['variant_id'],
            variant__product__slug=self.kwargs['product_slug'],
        )

    def perform_update(self, serializer):

        with transaction.atomic():

            variant = self.get_object().variant

            if serializer.validated_data.get('is_primary', False):
                VariantImage.objects.filter(
                    variant=variant,
                    is_primary=True,
                ).exclude(
                    pk=self.get_object().pk
                ).update(is_primary=False)

            serializer.save()
