# Casino Virtual — Full Stack (Frontend + Backend)

## Estructura
- `frontend/` — React + Tailwind + Framer Motion (npm start)
- `backend/` — Node/Express API (npm start)
- `docker-compose.yml` — Postgres + Backend
- `backend/migrations/01_schema.sql` — esquema base
- `backend/.env.example` — variables de entorno

## Cómo correr
### Backend + DB
```bash
docker compose up --build
# API: http://localhost:4000/api/health
```

### Frontend
```bash
cd frontend
npm install
npm start
# Web: http://localhost:3000
```

> Nota: Para desarrollo rápido, la API trae juegos mock en memoria y recarga sandbox.
