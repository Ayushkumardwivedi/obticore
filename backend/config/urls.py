from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path

def health(request):
    return JsonResponse({"status": "ok", "service": "ObtiCore Django API"})

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", health, name="health"),
    path("api/inquiries/", include("inquiries.urls")),
]
