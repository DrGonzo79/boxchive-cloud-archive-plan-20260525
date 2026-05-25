# Architecture

## System overview
Boxchive is a multi-tenant web/mobile SaaS with a capture app, ingestion pipeline, AI extraction service, review console, search index, and export connectors.

## Components
- **Mobile capture app**: React Native or PWA; uses device camera, local queue, quality checks, batch metadata.
- **Web app**: React/Next.js dashboard for review, search, admin, billing, and exports.
- **API**: Node/TypeScript service with REST endpoints for projects, batches, pages, metadata, search, and billing.
- **Storage**: S3-compatible object storage for originals and derivatives; PostgreSQL for metadata; OpenSearch/Meilisearch for full-text search.
- **Processing queue**: BullMQ/SQS jobs for OCR, image normalization, extraction, classification, embedding, and export.
- **AI services**: OCR/layout API, LLM extraction/classification, embeddings for semantic search, optional human review marketplace later.
- **Security**: tenant isolation, signed URLs, audit logs, RBAC, encryption at rest and in transit.

## Data model
- Organization: name, plan, taxonomy, naming convention, storage settings.
- Project: collection, goal, boxes, default metadata schema.
- Batch: scanner, location, box/folder labels, capture timestamp, processing status.
- Page: original image, normalized image, OCR text, layout, confidence, page order.
- Document: grouped pages, type, title, date range, entities, tags, confidence, reviewer status.
- Entity: person, organization, place, event, donor, exhibit, accession reference.
- ReviewEvent: reviewer, changes, confidence before/after, notes, source references.
- SearchTask: query, result clicked, success/failure feedback.

## Observability
- Processing latency per page.
- OCR failure reasons.
- Low-confidence queues by source/customer.
- Reviewer correction time/page.
- Search zero-result queries.
- Export failures.
- Tenant-level cost/page.

## Cost controls
- Compress/normalize images before OCR.
- Use tiered processing: cheap OCR for clean pages, premium model/human review for difficult pages.
- Cache OCR and extraction outputs immutably.
- Cap monthly included pages by plan.
