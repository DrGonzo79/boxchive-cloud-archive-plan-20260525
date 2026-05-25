# Source Implementation Notes

No production app code is included yet. Suggested stack:

- Frontend: Next.js + TypeScript for web console; React Native/Expo or PWA for capture.
- API: Node.js/TypeScript with Fastify or NestJS.
- DB: PostgreSQL + Prisma.
- Search: Meilisearch for MVP, OpenSearch later.
- Storage: S3-compatible object storage with signed URLs.
- Queue: BullMQ/Redis or SQS.
- OCR: Google Vision or Azure Document Intelligence for MVP.
- AI: LLM metadata extraction with strict JSON schemas, confidence scoring, and source references.
- Auth: Clerk/Auth0/Supabase Auth; RBAC by organization/project.
- Billing: Stripe subscriptions + metered processing add-ons.

First code milestone: upload a 20-page batch, OCR it, group pages into documents, present review queue, and search approved results.
