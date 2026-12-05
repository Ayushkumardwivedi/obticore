# ObtiCore Django + existing frontend deployment

This package keeps the uploaded ObtiCore frontend and adds the Django backend required by
the existing contact/consultation form.

Frontend API contract preserved:
POST /api/inquiries/

JSON:
{
  "first_name": "...",
  "last_name": "...",
  "email": "...",
  "organization": "...",
  "area": "...",
  "message": "...",
  "kind": "contact" | "consultation",
  "consent": true,
  "website": ""
}

Django admin:
https://obticore.com/admin/

Health check:
https://obticore.com/api/health/
