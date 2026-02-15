# AI Task Assistant

A portfolio-ready full-stack web application where users manage tasks and receive AI-powered task improvements.

## Overview

AI Task Assistant is a startup-style productivity MVP built with a clean architecture:

- Secure JWT authentication
- Task CRUD with priority and status workflow
- AI suggestion engine with mock fallback
- Responsive SaaS-style UI
- Dockerized local, development, and production environments

## Tech Stack

### Frontend

- React + Vite
- TailwindCSS
- Axios
- React Router

### Backend

- Node.js + Express.js
- Sequelize ORM (MVC pattern)
- JWT + bcrypt

### Database

- MySQL

## Project Structure

```text
.
+-- client
�   +-- Dockerfile
�   +-- nginx.conf
�   +-- package.json
�   +-- src
�   �   +-- components
�   �   +-- context
�   �   +-- hooks
�   �   +-- layouts
�   �   +-- pages
�   �   +-- services
+-- server
�   +-- Dockerfile
�   +-- package.json
�   +-- config
�   +-- controllers
�   +-- middlewares
�   +-- models
�   +-- routes
�   +-- services
�   +-- utils
�   +-- scripts
+-- docker-compose.yml
+-- docker-compose.dev.yml
+-- docker-compose.prod.yml
+-- README.md
```

## Architecture

### Backend (MVC)

- `controllers/`: Request handlers for auth/tasks
- `models/`: Sequelize models + associations
- `routes/`: REST endpoints and route composition
- `middlewares/`: auth guard + centralized error handling
- `services/`: AI integration boundary (`aiService.js`)
- `config/`: environment + database setup
- `utils/`: reusable helpers (`asyncHandler`, token helpers, API errors)

### Frontend

- `pages/`: route-level screens
- `components/`: reusable UI elements
- `layouts/`: dashboard shell and responsive app frame
- `services/`: Axios API layer per domain
- `hooks/context/`: auth session state and reusable hooks

## Environments

## 1) Local (No Docker)

### Prerequisites

- Node.js 20+
- npm
- MySQL 8+

### Steps

1. Create database:
   - `CREATE DATABASE ai_task_assistant;`
2. Configure backend env:
   - `server/.env` (already included; update credentials as needed)
3. Configure frontend env:
   - `client/.env` (already included)
4. Install dependencies:
   - `cd server && npm install`
   - `cd ../client && npm install`
5. Run backend:
   - `cd server && npm run dev`
6. Run frontend:
   - `cd client && npm run dev`
7. Open:
   - `http://localhost:5173`

## 2) Development (Docker + Hot Reload)

### Run

- `docker compose -f docker-compose.dev.yml --env-file .env.example up --build`

### Services

- Client: `http://localhost:5173`
- API: `http://localhost:5000/api`
- MySQL: `localhost:3306`

### Dev Features

- Frontend hot reload via Vite
- Backend auto-reload via Nodemon
- Named volumes for dependencies and DB data
- Health checks and dedicated development network

## 3) Production (Optimized)

### Run

- `docker compose -f docker-compose.prod.yml --env-file .env.example up --build -d`

### Services

- Client (Nginx): `https://your-domain`
- API: served via Nginx reverse proxy at `/api`
- MySQL (internal network by default in prod compose)

### Prod Features

- Multi-stage Docker builds
- Slim runtime images
- Nginx serving static React build and reverse proxying backend API
- HTTPS via Let's Encrypt (Certbot) with automatic renew attempts
- Restart policy + health checks + isolated production network

### Enable HTTPS Certificate (First Time)

1. Update root `.env` values: `DOMAIN`, `CERTBOT_EMAIL`, and optional `CERTBOT_CERT_NAME`.
2. Start prod stack: `docker compose -f docker-compose.prod.yml up -d --build`.
3. Request certificate: `sh scripts/init-letsencrypt.sh`.
4. Verify HTTPS at `https://<your-domain>`.

## Environment Variables

### Root (`.env.example`)

- `MYSQL_ROOT_PASSWORD`
- `MYSQL_DATABASE`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `SERVER_PORT`
- `CLIENT_PORT`
- `PROD_CLIENT_PORT`
- `PROD_HTTP_PORT`
- `PROD_HTTPS_PORT`
- `DOMAIN`
- `CERTBOT_EMAIL`
- `CERTBOT_CERT_NAME`

### Backend (`server/.env`)

- `PORT`
- `NODE_ENV`
- `CLIENT_ORIGIN`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `JWT_COOKIE_DAYS`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `OPENAI_API_KEY`
- `OPENAI_MODEL`

### Frontend (`client/.env`)

- `VITE_API_BASE_URL`

## Database Design

### `users`

- `id`
- `name`
- `email`
- `password`
- `createdAt`

### `tasks`

- `id`
- `title`
- `description`
- `status` (`todo | in-progress | done`)
- `priority` (`low | medium | high`)
- `userId`
- `createdAt`

### `ai_suggestions`

- `id`
- `taskId`
- `suggestion_text`
- `createdAt`

SQL schema: `server/scripts/schema.sql`

## API Documentation

Base URL: `/api`

### Auth

- `POST /auth/register`
  - body: `{ "name": "", "email": "", "password": "" }`
- `POST /auth/login`
  - body: `{ "email": "", "password": "" }`
- `POST /auth/logout` (protected)
- `GET /auth/me` (protected)

### Tasks

- `GET /tasks` (protected)
- `POST /tasks` (protected)
  - body: `{ "title": "", "description": "", "status": "todo", "priority": "medium" }`
- `PUT /tasks/:id` (protected)
- `DELETE /tasks/:id` (protected)
- `POST /tasks/:id/improve` (protected)
  - returns AI payload:
    - `suggestedTitle`
    - `suggestedSubtasks[]`
    - `productivityTips[]`
- `GET /tasks/:id/suggestions` (protected)

### Health

- `GET /health`

## AI Service Notes

`server/services/aiService.js` is intentionally split for easy provider swapping:

- If `OPENAI_API_KEY` is missing: returns deterministic mock suggestion
- If key exists: attempts OpenAI request
- On provider failure: safely falls back to mock suggestion

This keeps the app demo-ready while preserving a production integration boundary.

## UI/UX Highlights

- SaaS-style sidebar + dashboard shell
- Soft shadows, rounded cards, subtle motion
- Neutral palette with clean visual hierarchy
- Responsive behavior for desktop and mobile
- Loading skeleton cards while task data fetches

## Screenshots (Placeholders)

- `docs/screenshots/login.png`
- `docs/screenshots/dashboard.png`
- `docs/screenshots/ai-suggestion.png`

Add screenshots at those paths for portfolio presentation.

## Recruiter Notes

This project demonstrates:

- Full-stack architecture decisions
- Real auth/session handling with protected routes
- Scalable API and service-layer patterns
- Frontend component composition and state management
- Environment-specific Docker delivery strategy

## License

MIT
