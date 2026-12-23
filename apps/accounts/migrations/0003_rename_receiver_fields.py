
from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ('accounts', '0001_initial'),
    ]

    operations = [
        migrations.RenameField(
            model_name='address',
            old_name='reciever_name',
            new_name='receiver_name',
        ),
        migrations.RenameField(
            model_name='address',
            old_name='reciever_phone',
            new_name='receiver_phone',
        ),
    ]
