from django.urls import path
from .views import inquiry_create

urlpatterns = [
    path("", inquiry_create, name="inquiry-create"),
]
