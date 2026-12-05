# ObtiCore complete project — existing frontend + Django backend

This package is based on the uploaded ObtiCore source archive.

## Architecture

- `frontend/` = the original ObtiCore React/TanStack Start website.
- `backend/` = Django API added for the inquiry form.
- Nginx routes `/api/` and `/admin/` to Django.
- Nginx routes all other requests to the TanStack Start Node server.

## Django API contract preserved from the source archive

POST `/api/inquiries/`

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

The source README explicitly required the Django inquiry API and this exact payload/endpoint. The uploaded archive itself did not include the original Django source, so this backend recreates the documented contract.

## Django admin

`https://obticore.com/admin/`

## Health check

`https://obticore.com/api/health/`

## Local Django test

```bash
cd backend
python3 -m venv ../venv
source ../venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 127.0.0.1:8000
```

Then:

```bash
curl http://127.0.0.1:8000/api/health/
```

## Frontend production build

```bash
cd frontend
npm install
npm run build
node .output/server/index.mjs
```

The frontend build is configured for Nitro's `node-server` preset so it can run on a Hostinger VPS.
