# Transpara

Transpara is a full-stack starter for product supply-chain transparency.

## What You Get

- Browser extension (Chrome/Edge, MV3) that extracts product context from page metadata and sends it to backend analysis.
- FastAPI backend with mock-first architecture for:
  - Certification lookup
  - Sustainability and ethics scoring
  - Greenwashing risk heuristics
  - Alternative recommendations
- React + Tailwind dashboard with:
  - Hero section + demo search
  - Scores and explainability
  - Certifications and alternatives
  - Supply-path visualization

## Repo Structure

- `backend/` FastAPI service + tests
- `dashboard/` React frontend + tests
- `extension/` Chrome/Edge extension + tests
- `shared/` shared TypeScript contracts used by dashboard/extension

## Architecture Decisions

- **Mock-first service boundaries**: backend service modules (`certifications.py`, `alternatives.py`, `greenwashing.py`) isolate external-data concerns, so real API providers can be plugged in without breaking API contracts.
- **Shared model contracts**: TypeScript `shared/src/index.ts` ensures extension and dashboard stay in sync.
- **Simple NLP heuristic**: keyword-based greenwashing detector is intentionally lightweight and explainable for MVP.
- **Localhost integration**: both dashboard and extension target backend at `http://localhost:8000`.

## Quick Start

### 1) Backend (FastAPI)

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate  # Windows Git Bash
pip install -e .[dev]
uvicorn app.main:app --reload --port 8000
```

Run backend tests:

```bash
pytest
```

### 2) Dashboard (React)

```bash
npm install
npm run dev:dashboard
```

Run dashboard tests:

```bash
npm run test:dashboard
```

### 3) Extension (Chrome/Edge)

```bash
npm run build:extension
```

Then load `extension/` as unpacked extension in Chrome/Edge developer mode.

Detailed load steps:

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable Developer mode.
3. Click Load unpacked.
4. Select the `extension/` folder.
5. Keep backend running on `http://localhost:8000`.
6. Open a product page and click the Transpara popup action.

Why this works:

- `manifest.json` points content/background scripts to compiled files under `extension/dist/`.
- Popup HTML at `extension/src/popup/index.html` now imports `extension/dist/src/popup/index.js`.
- Re-run `npm run build:extension` whenever extension TypeScript changes.

Optional package step (for sharing/testing):

1. Zip the full `extension/` directory after build.
2. Unzip on another machine and use Load unpacked on that extracted folder.

Run extension tests:

```bash
npm run test:extension
```

## Example Pipeline Products

- `Coca-Cola Can`
- `Nike Shoes`
- `Patagonia Fleece`

These are pre-seeded in backend mock data and can be queried from dashboard/extension.

## API Contract

- `GET /api/health`
- `POST /api/analyze`

Example request:

```json
{
  "title": "Nike Shoes",
  "brand": "Nike",
  "metadata": {"source": "dashboard"}
}
```

## Stretch Feature Included

- Extension popup with loading + feedback states
- Dashboard hero + demo selector
- Clear placeholders for account/watchlist hooks (add in backend auth + dashboard state)

## Suggested Future Enhancements

- Data providers:
  - Open Food Facts, OpenCorporates, Open Supply Hub, Wikidata, GLEIF
- NLP/AI improvements:
  - Sentence-transformer claim classification
  - RAG over certification standards
  - Provider-agnostic LLM extraction with guardrails
- Product matching:
  - Add fuzzy matching + UPC/EAN normalization
- User accounts:
  - Add mock JWT auth then swap in Clerk/Auth0/Supabase Auth

## Notes

- This repo is starter-grade and optimized for clarity/extensibility.
- If CORS blocks extension requests, adjust `allow_origins` and host permissions for your local extension ID.
