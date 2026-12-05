from django.db import migrations, models

class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Inquiry",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("first_name", models.CharField(max_length=100)),
                ("last_name", models.CharField(max_length=100)),
                ("email", models.EmailField(max_length=254)),
                ("organization", models.CharField(blank=True, max_length=200)),
                ("area", models.CharField(max_length=200)),
                ("message", models.TextField(max_length=5000)),
                ("kind", models.CharField(choices=[("contact", "Contact"), ("consultation", "Consultation")], default="contact", max_length=20)),
                ("consent", models.BooleanField(default=False)),
                ("status", models.CharField(choices=[("new", "New"), ("in_progress", "In progress"), ("responded", "Responded"), ("archived", "Archived")], default="new", max_length=20)),
                ("ip_address", models.GenericIPAddressField(blank=True, null=True)),
                ("user_agent", models.TextField(blank=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
            options={
                "ordering": ["-created_at"],
                "indexes": [
                    models.Index(fields=["-created_at"], name="inquiries_i_created_3c1a0b_idx"),
                    models.Index(fields=["status", "-created_at"], name="inquiries_i_status_6e1b84_idx"),
                    models.Index(fields=["email"], name="inquiries_i_email_3c9f0d_idx"),
                ],
            },
        ),
    ]
