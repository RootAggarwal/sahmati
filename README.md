# Sahmati

Sahmati is a contract-risk assistant for farmers entering crop purchase agreements with buyers, exporters, and cooperatives.

## What is included

- `frontend/` - Next.js + Tailwind app for contract upload, risk review, market comparison, and negotiation guidance.
- `backend/` - FastAPI service for contract analysis, OCR/PDF text extraction hooks, and AI-assisted explanations.
- `db/` - PostgreSQL schema for users, contracts, analysis runs, and saved recommendations.

## Product shape

- Upload a contract PDF
- Extract and summarize the terms
- Flag risky clauses
- Compare price terms with market context
- Suggest negotiation points in simple farmer-friendly language

## AI integration

- OpenAI GPT API is wired in the backend as the primary explanation engine.
- Claude can be swapped in for the frontend design review or for an alternate explanation flow.

## Notes

- This is a buildable starter, not a deployed production system.
- Add your actual API keys in environment variables before running.
- Clerk auth and PostgreSQL are scaffolded so you can plug in real credentials easily.

## How to run backend locally

1. Install Python dependencies:
   - `cd backend`
   - `python -m pip install -r requirements.txt`
2. Create a copy of `.env.example` as `.env` and update values if needed.
3. Start the API:
   - `uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000`
4. Verify the backend:
   - Visit `http://localhost:8000/health`

## API endpoints

- `GET /contracts` — list all contracts
- `GET /contracts/{contract_id}` — get one contract by id
- `POST /contracts` — create a contract record
- `PUT /contracts/{contract_id}` — update a contract record
- `DELETE /contracts/{contract_id}` — delete a contract record
- `GET /contracts/search?query=...` — search contracts by filename or text
- `POST /analyze` — analyze contract text and return risk insights
- `POST /upload` — upload a contract file
- `POST /explain` — return a plain-language explanation of contract terms
