
import django_filters

from django.db.models import Exists, OuterRef

from .models import Product, ProductVariant


class ProductFilter(django_filters.FilterSet):

    category = django_filters.CharFilter(
        field_name='category__slug',
        lookup_expr='exact'
    )

    brand = django_filters.CharFilter(
        field_name='brand__slug',
        lookup_expr='exact'
    )

    is_featured = django_filters.BooleanFilter(
        field_name='is_featured'
    )

    min_price = django_filters.NumberFilter(
        method='filter_price'
    )

    max_price = django_filters.NumberFilter(
        method='filter_price'
    )

    def filter_price(self, queryset, name, value):
        # Price filtering is handled together in filter_queryset.
        return queryset

    def filter_queryset(self, queryset):

        queryset = super().filter_queryset(queryset)

        min_price = self.form.cleaned_data.get('min_price')
        max_price = self.form.cleaned_data.get('max_price')

        if min_price is not None or max_price is not None:

            variants = ProductVariant.objects.filter(
                product_id=OuterRef('pk'),
                is_active=True,
            )

            if min_price is not None:
                variants = variants.filter(
                    price__gte=min_price
                )

            if max_price is not None:
                variants = variants.filter(
                    price__lte=max_price
                )

            queryset = queryset.filter(
                Exists(variants)
            )

        return queryset

    class Meta:
        model = Product
        fields = [
            'category',
            'brand',
            'is_featured',
            'min_price',
            'max_price',
        ]
