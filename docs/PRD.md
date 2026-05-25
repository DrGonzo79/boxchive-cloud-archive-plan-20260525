# PRD — Boxchive MVP

## Problem
Paper-heavy small organizations cannot afford enterprise digitization and cannot trust ad-hoc DIY scanning. They need searchable records without losing archival context.

## ICP
Regional museums, historical societies, cultural nonprofits, churches, and associations with 20-200 boxes of mixed paper records and at least one volunteer/staff member willing to scan.

## JTBD
When a small institution needs to preserve and retrieve old records, they want volunteers to capture paper safely and have the archive become searchable so staff can answer grant, donor, board, exhibit, and provenance questions quickly.

## MVP capabilities
1. **Project setup**: organization, boxes, folders, collection names, naming convention, retention preferences.
2. **Guided mobile capture**: page detection, glare/blur warnings, retake prompts, batch labels, offline retry.
3. **Document processing**: OCR, layout analysis, date/name/place extraction, document-type classification.
4. **Review queue**: confidence flags, side-by-side original + extracted text, batch approve/edit, reviewer notes.
5. **Search archive**: full-text search, filters, entity facets, date ranges, document types, saved searches.
6. **Exports**: CSV metadata, PDF/image export, JSON manifest, Google Drive/Dropbox/S3 folder structure.
7. **Admin**: volunteers, reviewers, permissions, audit trail, usage, billing.

## Non-goals for MVP
- Fully automated handwriting transcription.
- HIPAA/legal-grade compliance claims.
- Physical mail-in scanning service.
- Broad consumer photo scanning.

## AI/model strategy
- Use a proven OCR/layout provider first (Google Vision, Azure Document Intelligence, or AWS Textract) to avoid model science drag.
- Use an LLM extraction layer only after OCR for structured metadata suggestions.
- Use organization-specific taxonomy examples to improve classification.
- Store confidence, provenance, and correction data for future fine-tuning.
- Human-in-the-loop review is mandatory for low-confidence or high-value documents.

## KPIs
- Capture completion rate >85% for volunteers.
- Retake rate <15% after onboarding.
- Printed OCR character accuracy >95% on clean pages.
- Common document-type classification >90% before public scaling claims.
- Reviewer correction time <45 seconds/page for ordinary pages.
- Successful search task rate >80% in pilot retrieval tests.
- Paid pilot conversion >40% from qualified demos.
