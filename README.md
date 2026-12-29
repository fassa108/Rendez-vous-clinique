# Rendez-vous-clinique

Plateforme de réservation sécurisée pour une clinique de physiothérapie fictive : FastAPI, PostgreSQL, React et React Native. Toutes les données sont fictives.

## Lancer en local

Il faut Docker Desktop.

```sh
docker compose up -d --build
```

- État de l'API : http://localhost:8000/health
- Documentation de l'API : http://localhost:8000/docs

## Développer l'API

Il faut Python 3.12 et uv (`python -m pip install uv`). Copier `api/.env.example` vers `api/.env`, puis :

```sh
docker compose up -d db
cd api
python -m uv sync
python -m uv run alembic upgrade head
python -m uv run pytest
```

## Développer le site web

Il faut Node.js 22. L'API doit tourner (`docker compose up -d`).

```sh
cd web
npm ci
npm run dev
```

Le site est à http://localhost:5173. Tests : `npm test`.

## Développer l'application mobile

Il faut Node.js 22 et l'application Expo Go sur un téléphone connecté au même Wi-Fi.

```sh
cd mobile
npm ci
npx expo start
```

Scanner le QR code avec Expo Go. Tests : `npm test`.

## Règles

- On passe par une branche et une pull request ; la CI doit être verte.
- Commits : `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`.
- Aucun secret dans le dépôt : seul `.env.example` est versionné.