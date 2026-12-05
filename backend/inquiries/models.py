from django.db import models

class Inquiry(models.Model):
    CONTACT = "contact"
    CONSULTATION = "consultation"
    KIND_CHOICES = [
        (CONTACT, "Contact"),
        (CONSULTATION, "Consultation"),
    ]

    NEW = "new"
    IN_PROGRESS = "in_progress"
    RESPONDED = "responded"
    ARCHIVED = "archived"
    STATUS_CHOICES = [
        (NEW, "New"),
        (IN_PROGRESS, "In progress"),
        (RESPONDED, "Responded"),
        (ARCHIVED, "Archived"),
    ]

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField(max_length=254)
    organization = models.CharField(max_length=200, blank=True)
    area = models.CharField(max_length=200)
    message = models.TextField(max_length=5000)
    kind = models.CharField(max_length=20, choices=KIND_CHOICES, default=CONTACT)
    consent = models.BooleanField(default=False)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=NEW)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["-created_at"]),
            models.Index(fields=["status", "-created_at"]),
            models.Index(fields=["email"]),
        ]

    def __str__(self):
        return f"{self.first_name} {self.last_name} — {self.email}"
