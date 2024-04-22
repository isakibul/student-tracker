# Student Attendance Server

TypeScript + Express + MongoDB REST API for managing student attendance sessions, user accounts, profiles, and attendance analytics.

## Features

- **Authentication & Security:** JWT access + refresh tokens, password change, role-based access control (`ADMIN`, `STUDENT`), `helmet`, `cors`, rate limiting, and Zod request validation.
- **User Management (Admin):** Filter, search, sort, paginate, select fields, update status (`PENDING` / `ACTIVE` / `REJECTED`), and full CRUD.
- **Profile Management:** View and update logged-in user profile (`firstName`, `lastName`, `phone`, `avatar`).
- **Attendance Sessions:** Admin can start/stop timed sessions with automatic expiration; students can check active sessions, mark attendance (duplicate-protected), and view history.
- **Analytics & Export:** Session-wise present/absent reports, student attendance percentage summaries with date-range filtering, and CSV export.
- **Health Check & Logging:** `GET /health` endpoint with DB status and uptime, plus structured request logging.

## Getting Started

```bash
cp .env.example .env
npm install
npm start
```

### Scripts

- `npm start` — Run development server with `nodemon` + `ts-node`
- `npm run build` — Compile TypeScript to `dist/`
- `npm run typecheck` — Type-check without emitting files
- `npm test` — Run unit tests with Vitest

## API Endpoints

### Health
- `GET /health` — Server and database health check

### Auth (`/api/v1/auth`)
- `POST /register` — Register a new user
- `POST /login` — Authenticate and receive access + refresh tokens
- `POST /refresh` — Refresh access token
- `GET /me` — Get current authenticated user
- `PATCH /change-password` — Update current user password

### Users (`/api/v1/users`, Admin only)
- `GET /` — List users (`search`, `role`, `accountStatus`, `sortBy`, `sortOrder`, `page`, `limit`, `select`)
- `POST /` — Create user
- `GET /:userId` — Get user by ID
- `PUT /:userId` — Replace/update user
- `PATCH /:userId` — Partially update user
- `PATCH /:userId/status` — Approve or reject account status
- `DELETE /:userId` — Delete user

### Profile (`/api/v1/profile`)
- `GET /me` — Get own profile
- `PATCH /me` — Create or update own profile
- `GET /:userId` — Get profile by user ID (Admin only)

### Admin Attendance (`/api/v1/admin/attendance`, Admin only)
- `POST /enable` — Start a new attendance session (`{ timeLimit }`)
- `PATCH /disable` — Close running attendance session
- `GET /status` — Get currently running session
- `GET /` — List past sessions (paginated)
- `GET /:id/report` — Session attendance report (present/absent/rate)
- `GET /:id/export` — Download attendees as CSV

### Student Attendance (`/api/v1/student/attendance`)
- `GET /status` — Check active attendance session
- `POST /:id` — Submit attendance for a running session
- `GET /my` — Paginated attendance history
- `GET /summary` — Attendance percentage summary (`?from=&to=`)
