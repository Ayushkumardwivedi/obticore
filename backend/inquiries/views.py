import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Inquiry

MAX_BODY_BYTES = 64 * 1024

def _client_ip(request):
    # Only trust X-Forwarded-For when requests are behind your own reverse proxy.
    forwarded = request.META.get("HTTP_X_FORWARDED_FOR")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR")

def _error(message, status=400):
    return JsonResponse({"detail": message}, status=status)

@csrf_exempt
def inquiry_create(request):
    if request.method != "POST":
        response = _error("Method not allowed.", 405)
        response["Allow"] = "POST"
        return response

    if int(request.META.get("CONTENT_LENGTH") or 0) > MAX_BODY_BYTES:
        return _error("Request body is too large.", 413)

    if not request.content_type.startswith("application/json"):
        return _error("Content-Type must be application/json.")

    try:
        data = json.loads(request.body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return _error("Invalid JSON body.")

    required = ["first_name", "last_name", "email", "area", "message"]
    missing = [key for key in required if not str(data.get(key, "")).strip()]
    if missing:
        return JsonResponse(
            {"detail": "Missing required fields.", "fields": missing},
            status=400,
        )

    # The frontend includes this hidden anti-spam honeypot field.
    if str(data.get("website", "")).strip():
        return _error("Spam submission rejected.", 400)

    consent = data.get("consent") is True
    if not consent:
        return _error("Consent is required.")

    kind = str(data.get("kind", "contact")).lower()
    if kind not in {Inquiry.CONTACT, Inquiry.CONSULTATION}:
        return _error("Invalid inquiry kind.")

    first_name = str(data["first_name"]).strip()
    last_name = str(data["last_name"]).strip()
    email = str(data["email"]).strip().lower()
    organization = str(data.get("organization", "")).strip()
    area = str(data["area"]).strip()
    message = str(data["message"]).strip()

    if len(first_name) > 100 or len(last_name) > 100:
        return _error("Name is too long.")
    if len(organization) > 200 or len(area) > 200:
        return _error("Organization or service area is too long.")
    if len(message) > 5000:
        return _error("Message is too long.")

    inquiry = Inquiry.objects.create(
        first_name=first_name,
        last_name=last_name,
        email=email,
        organization=organization,
        area=area,
        message=message,
        kind=kind,
        consent=True,
        ip_address=_client_ip(request),
        user_agent=request.META.get("HTTP_USER_AGENT", "")[:1000],
    )

    return JsonResponse(
        {
            "success": True,
            "message": "Inquiry submitted successfully.",
            "id": inquiry.pk,
        },
        status=201,
    )
