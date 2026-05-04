# Frontend — FitLog

React application for tracking workout sessions.

## Tech Stack
- React 19
- Vite
- Vanilla CSS (no UI library)

## Features
- User registration and login
- Add, view and delete workout sessions
- Stats dashboard (total workouts, time, activity types)
- JWT authentication via localStorage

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
└── vite.config.js
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
