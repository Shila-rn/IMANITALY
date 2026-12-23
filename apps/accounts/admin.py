
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Address
from .forms import CustomUserChangeForm, CustomUserCreationForm


class AddressInline(admin.TabularInline):
    model = Address
    extra = 0

    fields = (
        'title',
        'receiver_name',
        'receiver_phone',
        'country',
        'city',
        'street',
        'postal_code',
        'unit',
        'is_default',
    )


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    add_form = CustomUserCreationForm
    form = CustomUserChangeForm

    list_display = (
        'id',
        'username',
        'email',
        'phone',
        'is_active',
        'is_staff',
        'date_joined',
    )

    list_filter = (
        'is_active',
        'is_staff',
        'gender',
        'date_joined',
    )

    search_fields = (
        'username',
        'email',
        'phone',
        'first_name',
        'last_name',
    )

    ordering = ('-date_joined',)

    readonly_fields = (
        'date_joined',
        'last_login',
    )

    fieldsets = UserAdmin.fieldsets + (
        (
            'Additional Information',
            {
                'fields': (
                    'phone',
                    'birth_date',
                    'gender',
                    'avatar',
                )
            }
        ),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        (
            'Additional Information',
            {
                'fields': (
                    'email',
                    'phone',
                )
            }
        ),
    )

    inlines = [AddressInline]



@admin.register(Address)
class AddressAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'title',
        'receiver_name',
        'receiver_phone',
        'city',
        'is_default',
        'created_at',
    )

    list_filter = (
        'title',
        'is_default',
        'country',
        'city',
    )

    search_fields = (
        'user__username',
        'user__email',
        'receiver_name',
        'receiver_phone',
        'postal_code',
    )

    readonly_fields = (
        'created_at',
        'updated_at',
    )

    list_select_related = ('user',)
