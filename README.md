# Incrediblegrills

A Next.js ordering website for Incrediblegrills. The menu names and prices are transcribed from the client's supplied price list. Food images marked as illustrative are AI-generated; two supplied grilled-food photographs are also included.

## Requirements
- Node.js 20.9+
- Neon PostgreSQL

## Local setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and enter the Incrediblegrills Neon pooled and direct connection URLs.
3. Configure the admin variables and WhatsApp number.
4. Run `npx prisma generate` and `npx prisma migrate deploy`.
5. Start the app with `npm run dev`.

## Environment variables
- `DATABASE_URL`: Neon pooled connection string.
- `DIRECT_URL`: Neon direct connection string, used for migrations.
- `INCREDIBLEGRILLS_WHATSAPP_NUMBER`: WhatsApp number in international format without `+` (default `2349123004703`).
- `INCREDIBLEGRILLS_ADMIN_EMAIL`: admin sign-in email.
- `INCREDIBLEGRILLS_ADMIN_PASSWORD_HASH`: bcrypt hash of the admin password.
- `INCREDIBLEGRILLS_SESSION_SECRET`: random secret of at least 32 characters.

## Orders and payments
Orders are saved to PostgreSQL. WhatsApp ordering opens a pre-filled message to the business. Delivery fees are intentionally left for separate confirmation. Online Paystack payment is not enabled in this version; configure and test it before advertising online card payments.

## Deployment
Deploy as a separate Vercel project and add all production environment variables in Vercel Project Settings. Do not reuse SOFJAM credentials or repository settings.
