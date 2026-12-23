
from django.contrib import admin

from .models import Cart, CartItem


class CartItemInline(admin.TabularInline):

    model = CartItem

    extra = 0

    can_delete = False

    fields = (
        'variant',
        'quantity',
        'created_at',
        'updated_at',
    )

    readonly_fields = (
        'variant',
        'quantity',
        'created_at',
        'updated_at',
    )


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'total_quantity',
        'subtotal',
        'created_at',
        'updated_at',
    )

    search_fields = (
        'user__username',
        'user__email',
    )

    readonly_fields = (
        'user',
        'created_at',
        'updated_at',
        'total_quantity',
        'subtotal',
    )

    inlines = [
        CartItemInline,
    ]

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
