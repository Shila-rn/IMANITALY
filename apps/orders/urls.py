from django.urls import path
from .views import CheckoutAPIView, PaymentCallbackAPIView, OrderListAPIView, OrderDetailAPIView

urlpatterns = [
    path('', OrderListAPIView.as_view()),
    path('checkout/', CheckoutAPIView.as_view()),
    path('payment/callback/', PaymentCallbackAPIView.as_view()),
    path('<int:pk>/', OrderDetailAPIView.as_view()),
]