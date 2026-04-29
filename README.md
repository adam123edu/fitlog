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

### 2. Start backend + database
```bash
docker-compose up --build
```

### 3. Start frontend
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Running Tests
```bash
cd backend
./mvnw test
```
 