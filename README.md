# Boxchive: Phone-to-Cloud Archives for Paper-Heavy Small Organizations

Build-plan repo for a public prototype and product strategy based on the 2026-05-25 Idea of the Day: **AI scanning app for paper-heavy small organizations**.

Public idea source: https://www.ideabrowser.com/idea/digitizeondemand-ai-driven-archival-document-conversion-3687

## Thesis
Small museums, local historical societies, small law offices, churches, nonprofits, and specialty associations have decades of paper records trapped in cabinets. Enterprise scanning vendors are too expensive and generic; DIY scanning creates folders full of unsearchable images. Boxchive wins by turning a volunteer's phone into a guided capture station and converting messy mixed-era paper into a searchable, reviewable, organization-specific archive.

## Narrow paid wedge
Start with regional museums and historical societies with 20-200 boxes of board minutes, donor letters, exhibit logs, newsletters, clippings, and accession paperwork. Their urgent job is not "digitize everything"; it is **find grant, donor, provenance, and board-history evidence in minutes without a $50K vendor quote**.

## MVP
- Mobile guided capture flow for volunteers: batch, page, retake, glare detection, and box/folder labels.
- OCR + layout extraction for printed documents; handwritten material routed to human review until confidence improves.
- AI classification by document type, year, person, organization, place, donor, exhibit, and accession reference.
- Archivist review queue with confidence flags, batch approvals, and source-image traceability.
- Searchable cloud archive with export to the organization's existing naming convention and folder structure.

## Repo contents
- `index.html`, `styles.css`, `script.js` — polished static product/prototype page.
- `docs/OFFICE_HOURS.md` — product diagnostic using the gstack office-hours rubric.
- `docs/CEO_REVIEW.md` — adversarial CEO review and decisions made before publishing.
- `docs/PRD.md` — product requirements.
- `docs/ARCHITECTURE.md` — technical architecture.
- `docs/ROADMAP.md` — 30/60/90-day plan.
- `docs/GTM.md` — ICP, offer ladder, channels, validation.
- `docs/RISKS.md` — product, market, security, and execution risks.
- `research/notes.md` — summarized source research, with private email/tracking removed.
- `src/README.md` — implementation notes for future code.

## Success metric
The first success metric is **10 real archive managers processing 500+ mixed pages each, with search/retrieval accuracy good enough that they renew rather than export and leave.**
