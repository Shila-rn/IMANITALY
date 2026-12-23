
from django.urls import path

from .views import (
    RegisterView,
    UserProfileView,
    PasswordChangeView,
    AddressListCreateView,
    AddressDetailView,
)


urlpatterns = [

    path(
        'register/',
        RegisterView.as_view(),
        name='register'
    ),

    path(
        'me/',
        UserProfileView.as_view(),
        name='profile'
    ),

    path(
        'change-password/',
        PasswordChangeView.as_view(),
        name='change-password'
    ),

    path(
        'addresses/',
        AddressListCreateView.as_view(),
        name='address-list-create'
    ),

    path(
        'addresses/<int:pk>/',
        AddressDetailView.as_view(),
        name='address-detail'
    ),

]
