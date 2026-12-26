# StayFinder architecture

## Application shape
Start with a modular monolith using the Next.js App Router. Keep domain logic in feature modules and expose server-only operations through route handlers or server actions. Extract services only when scale or team boundaries justify it.

## Domains
- Identity and access: users, roles, host verification, sessions.
- Catalogue: properties, locations, media, amenities, moderation.
- Availability and pricing: per-night calendar, seasonal overrides, minimum stay.
- Reservations: temporary holds, confirmation, cancellation and completion.
- Payments: gateway orders, verified webhooks, refunds and reconciliation.
- Marketplace ledger: commission calculation, host payable and payout records.
- Engagement: wishlists, reviews, messaging and notifications.
- Operations: admin roles, audit trail, disputes and reports.

## Booking correctness
- Treat check-out as an exclusive date.
- Create holds in a database transaction and expire them with a scheduled worker.
- Enforce no-overlap at the database layer. Add a PostgreSQL daterange exclusion constraint in a custom migration for active booking states; application checks alone are not sufficient.
- Confirm online bookings only after verifying the gateway webhook signature and payment state.
- Make webhook processing idempotent using a unique provider event ID.
- Store all money as integer paise and snapshot the full price breakdown on the booking.
- Keep an append-only payment, commission and payout ledger.

## India-specific considerations
- INR is the initial platform currency.
- Pay-at-property reservations need explicit host collection and commission reconciliation workflows.
- Verify payment-provider approval for marketplace settlements before promising automated split payouts.
- Complete privacy, consumer, tax, host verification and property compliance review with the client's advisors before launch.

## Environments
Use separate development, staging and production databases and gateway credentials. Keep secrets in encrypted deployment environment settings. Never commit local environment files.
