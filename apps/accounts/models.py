from django.db import models
from django.contrib.auth.models import AbstractUser
from .managers import CustomUserManager
from django.db.models import CASCADE

class User(AbstractUser):
    class GenderChoices (models.TextChoices):
        MALE = 'M', 'Male'
        FEMALE = 'F', 'Female'
        OTHER = 'O' , 'Other'

    email = models.EmailField(unique= True , verbose_name= 'email address')
    phone = models.CharField (unique=True , max_length= 12 , null=True , blank=True , verbose_name= 'phone number')
    birth_date = models.DateField (null= True , blank=True , verbose_name= "birth date")
    gender = models.CharField(max_length= 1 , choices=GenderChoices.choices, )
    avatar =models.ImageField(upload_to= "users/avatars/" , null= True , blank=True , verbose_name='profile photo')

    objects =CustomUserManager()

    class Meta:
        verbose_name = "User"
        verbose_name_plural ="Users"
        ordering = ["-date_joined"]

    def __str__(self):
        return self.username


class Address (models.Model):
    class AddressType(models.TextChoices):
        HOME ='home' , 'Home'
        WORK = 'work' ,'Work'
        OTHER = 'other' , 'Other'

    user = models.ForeignKey(User , on_delete= CASCADE , related_name= 'addresses')
    title = models.CharField (max_length= 20 , choices= AddressType.choices , default= AddressType.HOME)
    receiver_name = models.CharField(
        max_length=100,
        verbose_name='Receiver name'
    )

    receiver_phone = models.CharField(
        max_length=12,
        verbose_name='Receiver phone'
    )
    country = models.CharField(max_length= 50)
    city = models.CharField(max_length= 100)
    street = models.TextField()
    postal_code = models.CharField(max_length=20)
    unit = models.CharField (blank=True , max_length= 100)
    is_default = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at =models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Address'
        verbose_name_plural = 'Addresses'
        ordering = ['-is_default', '-created_at']

        constraints = [
            models.UniqueConstraint(
                fields=['user'],
                condition=models.Q(is_default=True),
                name='unique_default_address_per_user'
            )
        ]

    def __str__(self):
        return f'{self.user.username} - {self.city} - {self.title}'
    