# FitLog

A fullstack workout tracker. Users register, log in and keep a personal log of their workouts. The project covers the whole chain: a secured REST API, a React frontend, a MySQL database, Docker and a CI pipeline in GitHub Actions.

## Tech stack

| Area | Technologies |
|---|---|
| Backend | Java 21, Spring Boot 3, Spring Data JPA, Spring Security |
| Auth | JWT (stateless), BCrypt password hashing |
| Frontend | React 19, Vite, served by nginx |
| Database | MySQL 8 |
| Testing | JUnit 5, Mockito |
| DevOps | Docker, Docker Compose, GitHub Actions, Railway |

## Architecture

```mermaid
flowchart LR
    U[Browser] --> F[React frontend<br/>nginx]
    F -->|REST + JWT| B[Spring Boot API]
    B --> DB[(MySQL)]
```

The backend is layered into controller, service, repository and model, with DTOs at the API boundary and a global exception handler that maps errors to proper HTTP status codes. A JWT filter authenticates each request, and a user can only read and change their own workouts.

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/workouts` | List your workouts |
| POST | `/api/workouts` | Log a workout |
| PUT | `/api/workouts/{id}` | Update a workout |
| DELETE | `/api/workouts/{id}` | Delete a workout |

All `/api/workouts` endpoints require `Authorization: Bearer <token>`.

## Run locally with Docker

Create a `.env` file in the project root:

```
DB_NAME=workout_tracker
DB_USER=workoutuser
DB_PASSWORD=yourpassword
DB_ROOT_PASSWORD=yourrootpassword
JWT_SECRET=your-long-secret-key-here
```

Start everything:

```bash
docker compose up --build
```

Frontend: http://localhost:5173, backend: http://localhost:8080

## Tests and CI

```bash
cd backend
./mvnw test
```

Every push and pull request to `main` runs the test suite in GitHub Actions and uploads the test reports.

## Deployment

The app was deployed on Railway as separate frontend and backend services with a managed MySQL database. The backend URL is passed to the frontend at build time through the `VITE_API_URL` build argument.

## Background

Built individually as part of a DevOps course in the Agile Java Developer program at Edugrade.
