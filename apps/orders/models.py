from django.conf import settings
from django.db import models


class Order(models.Model):
    class Status(models.TextChoices):
        AWAITING = 'awaiting_payment', 'در انتظار پرداخت'
        PAID = 'paid', 'پرداخت شده'
        SHIPPED = 'shipped', 'ارسال شده'
        DELIVERED = 'delivered', 'تحویل شده'
        CANCELLED = 'cancelled', 'لغو شده'

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name='orders')
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.AWAITING)
    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=11)
    province = models.CharField(max_length=100)
    city = models.CharField(max_length=100)
    address = models.TextField()
    postal_code = models.CharField(max_length=10)
    note = models.TextField(blank=True)
    total_price = models.DecimalField(max_digits=18, decimal_places=0, default=0)  # تومان
    track_id = models.BigIntegerField(null=True, blank=True, unique=True)
    ref_number = models.CharField(max_length=50, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    variant = models.ForeignKey('products.ProductVariant', on_delete=models.PROTECT, related_name='order_items')
    product_name = models.CharField(max_length=250)
    sku = models.CharField(max_length=100)
    color = models.CharField(max_length=50, blank=True)
    size = models.CharField(max_length=30, blank=True)
    unit_price = models.DecimalField(max_digits=14, decimal_places=0)
    quantity = models.PositiveIntegerField()