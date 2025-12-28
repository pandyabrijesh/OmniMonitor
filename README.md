# OmniMonitor

OmniMonitor is a modular media intelligence platform with three primary modules:

- Electronic Media Monitoring (YouTube / live streams)
- E-Newspaper Monitoring
- Social Media Monitoring

This repo is structured as a **modular monolith** that can be evolved into
separate microservices later.

## Quickstart

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173
