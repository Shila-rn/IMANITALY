from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    can_delete = False
    readonly_fields = ('variant', 'product_name', 'sku', 'color', 'size', 'unit_price', 'quantity')

    def has_add_permission(self, request, obj=None):
        return False


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'full_name', 'phone', 'total_price', 'status', 'created_at')
    list_filter = ('status', 'created_at')
    readonly_fields = ('user', 'total_price', 'track_id', 'ref_number', 'paid_at', 'created_at')
    inlines = [OrderItemInline]