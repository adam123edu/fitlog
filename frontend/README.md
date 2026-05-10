# Frontend — FitLog

React application for tracking workout sessions.

## Tech Stack
- React 19
- Vite
- Vanilla CSS (no UI library)

## Features
- User registration and login
- Add, edit and delete workout sessions
- Stats dashboard (total workouts, time, activity types)
- Weekly activity bar chart (last 7 days, vanilla CSS)
- JWT authentication via localStorage

## Running with Docker

From the project root (starts frontend, backend and database together):
```bash
docker-compose up --build
```

Frontend is served by nginx on port 5173. The backend URL is configured
at build time via the `VITE_API_URL` build arg (defaults to `http://localhost:8080`).

To deploy to another server, override the build arg in docker-compose.yml:
```yaml
args:
  VITE_API_URL: http://your-server-ip:8080
```

## Running Locally

Make sure the backend is running first, then:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure
```
frontend/
├── src/
│   └── App.jsx        # Main application — all views and logic
├── public/
├── index.html
├── Dockerfile
└── vite.config.js
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
