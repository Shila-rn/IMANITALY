
from django.urls import path

from .views import (
    ProductListView,
    ProductDetailView,
    CategoryListView,
    BrandListView,
    ProductCreateView,
    ProductUpdateView,
    ProductVariantCreateView,
    ProductVariantUpdateView, 
    VariantAttributeListCreateView,
    VariantAttributeDetailView,
    ProductImageListCreateView,
    ProductImageDetailView,
    VariantImageListCreateView,
    VariantImageDetailView,
)


app_name = 'products'

urlpatterns = [

    # Categories and brands
    path(
        'categories/',
        CategoryListView.as_view(),
        name='category-list'
    ),

    path(
        'brands/',
        BrandListView.as_view(),
        name='brand-list'
    ),

    # Product creation and update
    path(
        'create/',
        ProductCreateView.as_view(),
        name='product-create'
    ),

    path(
        '<slug:slug>/edit/',
        ProductUpdateView.as_view(),
        name='product-update'
    ),

    # Variant creation and update
    path(
        '<slug:product_slug>/variants/create/',
        ProductVariantCreateView.as_view(),
        name='variant-create'
    ),

    path(
        '<slug:product_slug>/variants/<int:pk>/edit/',
        ProductVariantUpdateView.as_view(),
        name='variant-update'
    ),

    # Product listing and detail
    path(
        '',
        ProductListView.as_view(),
        name='product-list'
    ),



    # Product Images
    path(
        '<slug:product_slug>/images/',
        ProductImageListCreateView.as_view(),
        name='product-image-list-create'
    ),

    path(
        '<slug:product_slug>/images/<int:pk>/',
        ProductImageDetailView.as_view(),
        name='product-image-detail'
    ),

    # Variant Attributes
    path(
        '<slug:product_slug>/variants/<int:variant_id>/attributes/',
        VariantAttributeListCreateView.as_view(),
        name='variant-attribute-list-create'
    ),

    path(
        '<slug:product_slug>/variants/<int:variant_id>/attributes/<int:pk>/',
        VariantAttributeDetailView.as_view(),
        name='variant-attribute-detail'
    ),

    # Variant Images
    path(
        '<slug:product_slug>/variants/<int:variant_id>/images/',
        VariantImageListCreateView.as_view(),
        name='variant-image-list-create'
    ),

    path(
        '<slug:product_slug>/variants/<int:variant_id>/images/<int:pk>/',
        VariantImageDetailView.as_view(),
        name='variant-image-detail'
    ),


    path(
        '<slug:slug>/',
        ProductDetailView.as_view(),
        name='product-detail'
    ),

]
