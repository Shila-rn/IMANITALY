
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import User, Address


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password],
        style={'input_type': 'password'}
    )

    password_confirm = serializers.CharField(
        write_only=True,
        required=True,
        style={'input_type': 'password'}
    )

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'phone',
            'password',
            'password_confirm',
        ]

        read_only_fields = ['id']

    def validate(self, attrs):

        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError({
                'password_confirm': 'Passwords do not match.'
            })

        return attrs

    def create(self, validated_data):

        validated_data.pop('password_confirm')

        password = validated_data.pop('password')

        user = User.objects.create_user(
            password=password,
            **validated_data
        )

        return user


class UserProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User

        fields = [
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'phone',
            'birth_date',
            'gender',
            'avatar',
            'date_joined',
        ]

        read_only_fields = [
            'id',
            'username',
            'date_joined',
        ]

    def validate_phone(self, value):

        if value:
            queryset = User.objects.filter(phone=value)

            if self.instance:
                queryset = queryset.exclude(
                    pk=self.instance.pk
                )

            if queryset.exists():
                raise serializers.ValidationError(
                    'This phone number is already registered.'
                )

        return value


class PasswordChangeSerializer(serializers.Serializer):

    old_password = serializers.CharField(
        write_only=True,
        required=True
    )

    new_password = serializers.CharField(
        write_only=True,
        required=True,
        validators=[validate_password]
    )

    confirm_password = serializers.CharField(
        write_only=True,
        required=True
    )

    def validate_old_password(self, value):

        user = self.context['request'].user

        if not user.check_password(value):
            raise serializers.ValidationError(
                'Current password is incorrect.'
            )

        return value

    def validate(self, attrs):

        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })

        if attrs['old_password'] == attrs['new_password']:
            raise serializers.ValidationError({
                'new_password': 'New password must be different.'
            })

        return attrs

class AddressSerializer(serializers.ModelSerializer):

    class Meta:
        model = Address

        fields = [
            'id',
            'title',
            'receiver_name',
            'receiver_phone',
            'country',
            'city',
            'street',
            'postal_code',
            'unit',
            'is_default',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]

    def validate_receiver_phone(self, value):

        if not value.strip():
            raise serializers.ValidationError(
                'Receiver phone cannot be empty.'
            )

        return value

    def validate_is_default(self, value):

        if not value:
            return value

        request = self.context.get('request')

        if not request or not request.user.is_authenticated:
            return value

        queryset = Address.objects.filter(
            user=request.user,
            is_default=True
        )

        if self.instance:
            queryset = queryset.exclude(
                pk=self.instance.pk
            )

        if queryset.exists():
            raise serializers.ValidationError(
                'You already have a default address.'
            )

        return value