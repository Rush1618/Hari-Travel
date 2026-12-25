# Deployment, Backup & Recovery Guide — Hari Holiday Home

## 1. Pre-Production Checklist (Mandatory)

1. **Secrets & Environment:**
   - Replace `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` with 64-character cryptographically random secrets.
   - Set `NODE_ENV=production` (disables Swagger `/api/docs`, disables dev-only seed accounts, enforces webhook signature requirement).
   - Configure live `DATABASE_URL` pointing to a private, TLS-encrypted managed PostgreSQL 16+ instance.
   - Configure live payment gateway credentials (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`) after owner sign-off.
2. **Owner Business Sign-Off:**
   - Verify office address, phone/WhatsApp number, support email, commencement year, GST/tax details, and package pricing/inclusions before changing any `DRAFT` package to `PUBLISHED`.

---

## 2. Docker Production Build

```bash
docker build -f infrastructure/docker/Dockerfile.api -t hhh-api:latest .
docker build -f infrastructure/docker/Dockerfile.web -t hhh-web:latest .
```

Run database migrations before starting new API containers:

```bash
npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma
```

---

## 3. PostgreSQL Backup & Recovery Procedures

### Automated Daily Backup
```bash
pg_dump "$DATABASE_URL" --format=custom --file="hhh_backup_$(date +%F).dump"
```
Store encrypted backups in private off-site object storage with 30-day retention.

### Point-in-Time Recovery / Restore Test
```bash
pg_restore --clean --if-exists --no-owner --dbname="$RESTORE_DATABASE_URL" hhh_backup_YYYY-MM-DD.dump
```
Test restore integrity monthly against a staging database before relying on backups in production.
