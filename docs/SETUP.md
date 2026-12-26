# Local setup

## Requirements
- Node.js 20.9 or newer
- npm
- PostgreSQL 15 or newer

## Install
1. Copy .env.example to .env.local and set DATABASE_URL.
2. Install dependencies with npm install.
3. Generate Prisma Client with npm run db:generate.
4. Apply the schema with npm run db:migrate.
5. Start the app with npm run dev.

## Routes
- / — public discovery landing page
- /api/health — application health check
- /api/properties — published property search (city, type, guests, page, limit)

The homepage currently uses curated demo listings. The property API reads published listings from PostgreSQL. Authentication, host onboarding, booking transactions, payments and admin operations are planned follow-on implementation slices and are not yet production-enabled.
