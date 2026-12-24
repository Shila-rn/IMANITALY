import requests
from django.conf import settings

BASE = 'https://gateway.zibal.ir'


def call(endpoint, **data):
    res = requests.post(
        f'{BASE}/v1/{endpoint}',
        json={'merchant': settings.ZIBAL_MERCHANT, **data},
        timeout=15,
    )
    res.raise_for_status()
    return res.json()


def start_url(track_id):
    return f'{BASE}/start/{track_id}'