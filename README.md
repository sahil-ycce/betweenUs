# Shared Sonic Space (betweenUs)

A private, invite-only shared music timeline for two Spotify users.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express + MongoDB (Mongoose)
- Auth: Spotify OAuth (Authorization Code Flow)

## Monorepo Layout
- `frontend/` React app
- `backend/` Express API

## Quick Start

### 1) Install dependencies
```bash
npm install
npm run install:all
```

### 2) Configure environment
Copy examples and set values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 3) Run development servers
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Core Flows
- Login with Spotify
- Create a private space
- Invite exactly one other member via link
- Add songs by Spotify track URL
- View stacked timeline and expand Spotify Embed inline

## API Overview
- `GET /api/auth/spotify/login`
- `GET /api/auth/spotify/callback`
- `GET /api/auth/me`
- `POST /api/spaces`
- `POST /api/spaces/:spaceId/join`
- `GET /api/spaces/:spaceId`
- `GET /api/spaces/:spaceId/songs`
- `POST /api/spaces/:spaceId/songs`

All space/song APIs require membership validation.
