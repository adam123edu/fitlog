# Backend — FitLog

Spring Boot REST API with JWT authentication and MySQL database.

## Tech Stack
- Java 21
- Spring Boot 3
- Spring Security + JWT
- Spring Data JPA
- MySQL 8.0
- Lombok
- Maven

## API Endpoints

### Auth
| Method | Endpoint | Auth | Body |
|---|---|---|---|
| POST | `/api/auth/register` | No | `{username, email, password}` |
| POST | `/api/auth/login` | No | `{username, password}` |

Both return `{token, username}`.

### Workouts
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/workouts` | Bearer token | Get all workouts |
| POST | `/api/workouts` | Bearer token | Add a workout |
| PUT | `/api/workouts/{id}` | Bearer token | Update a workout |
| DELETE | `/api/workouts/{id}` | Bearer token | Delete a workout |

## Running Locally

### With Docker (recommended)
From the project root:
```bash
docker-compose up --build
```

### Without Docker
Make sure MySQL is running, then:
```bash
./mvnw spring-boot:run
```

Backend runs on `http://localhost:8080`.

## Running Tests
```bash
./mvnw test
```

Tests are located in `src/test/java` and cover:
- `UserServiceTest` — registration, duplicate validation, load by username
- `WorkoutServiceTest` — CRUD operations and authorization (users cannot delete each other's workouts)

## Environment Variables
The backend requires these variables (set via `.env` in project root):

| Variable | Description |
|---|---|
| `SPRING_DATASOURCE_URL` | MySQL connection URL |
| `SPRING_DATASOURCE_USERNAME` | Database username |
| `SPRING_DATASOURCE_PASSWORD` | Database password |
| `JWT_SECRET` | Secret key for signing JWT tokens |
