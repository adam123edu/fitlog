# 💪 FitLog — Workout Tracker

Fullstack workout tracking app built with Spring Boot, React and MySQL.

## Tech Stack
- **Backend:** Spring Boot 3, Java 21, JWT authentication
- **Frontend:** React 19, Vite
- **Database:** MySQL 8.0 (Docker)
- **CI/CD:** GitHub Actions
## Getting Started

### 1. Create a `.env` file in the project root
```
DB_NAME=workout_tracker
DB_USER=workoutuser
DB_PASSWORD=yourpassword
DB_ROOT_PASSWORD=yourrootpassword
JWT_SECRET=your-long-secret-key-here
```

### 2. Start all services
```bash
docker-compose up --build
```

This starts frontend (port 5173), backend (port 8080) and database together.

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Local development (without Docker)

Start backend + database first, then run the frontend dev server:
```bash
cd frontend
npm install
npm run dev
```

## Running Tests
```bash
cd backend
./mvnw test
```
 