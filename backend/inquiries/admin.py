from django.contrib import admin
from .models import Inquiry

@admin.register(Inquiry)
class InquiryAdmin(admin.ModelAdmin):
    list_display = (
        "created_at", "first_name", "last_name", "email",
        "organization", "area", "kind", "status",
    )
    list_filter = ("kind", "status", "area", "created_at")
    search_fields = ("first_name", "last_name", "email", "organization", "message")
    readonly_fields = ("created_at", "ip_address", "user_agent")
    ordering = ("-created_at",)
    date_hierarchy = "created_at"
