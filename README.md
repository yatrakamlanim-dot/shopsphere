# ShopSphere

ShopSphere is an e-commerce recommendation platform that combines a React web
client, a TypeScript/Express API, a relational database, and a Python
recommendation engine.

## Repository layout

- `frontend/web` - React + TypeScript customer and administration interface
- `backend` - Express + TypeScript REST API
- `ml` - notebooks, training utilities, datasets, and generated models
- `docs` - project report, architecture, UML, database, GUI, and API documentation

## Quick start

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend/web
npm install
npm run dev
```

### ML

```bash
cd ml
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python src/train.py
```

The API defaults to `http://localhost:5000`; the web client defaults to
`http://localhost:5173`.
