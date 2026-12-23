
from django.urls import path

from .views import (
    CartAPIView,
    AddCartItemAPIView,
    CartItemDetailAPIView,
    ClearCartAPIView,
)


app_name = 'cart'

urlpatterns = [

    path(
        '',
        CartAPIView.as_view(),
        name='cart-detail',
    ),

    path(
        'items/',
        AddCartItemAPIView.as_view(),
        name='cart-item-add',
    ),

    path(
        'items/<int:item_id>/',
        CartItemDetailAPIView.as_view(),
        name='cart-item-detail',
    ),

    path(
        'clear/',
        ClearCartAPIView.as_view(),
        name='cart-clear',
    ),

]
