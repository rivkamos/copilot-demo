# copilot-demo

Production-ready Node.js backend built with TypeScript, Express, and clean architecture. Includes authentication (JWT), user management, todos, and a health check endpoint.

## Requirements

- [Node.js](https://nodejs.org/) 22 LTS or newer
- npm 10+

## Quick start

```bash
# Install dependencies
npm install

# Copy environment template and edit secrets
cp .env.example .env

# Start development server (hot reload)
npm run dev
```

The API listens on `http://localhost:3000` by default (configurable via `PORT`).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled production build |
| `npm test` | Run unit and integration tests |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Lint source and tests |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run format` | Format code with Prettier |
| `npm run typecheck` | Type-check without emitting |

## Environment variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `NODE_ENV` | No | `development` | `development`, `test`, or `production` |
| `PORT` | No | `3000` | HTTP port |
| `JWT_SECRET` | Yes | — | Secret for signing JWTs (min 32 chars) |
| `JWT_EXPIRES_IN` | No | `1h` | Token lifetime (e.g. `1h`, `7d`) |
| `BCRYPT_ROUNDS` | No | `12` | bcrypt cost factor (10–15) |

## API

Base path: `/api`

### Health

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/health` | No | Service health and uptime |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "status": "ok",
    "timestamp": "2026-06-01T12:00:00.000Z",
    "uptime": 123.45,
    "environment": "development"
  }
}
```

### Auth

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `POST` | `/auth/register` | No | Create account |
| `POST` | `/auth/login` | No | Obtain access token |

**Register / login body:**

```json
{
  "email": "user@example.com",
  "password": "yourpassword",
  "name": "Your Name"
}
```

`name` is only required for register. Password must be 8–128 characters.

**Response (201 register / 200 login):**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "Your Name",
      "createdAt": "...",
      "updatedAt": "..."
    },
    "accessToken": "eyJhbG..."
  }
}
```

### Users

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/users/me` | Bearer | Current user profile |
| `GET` | `/users/:id` | Bearer | User by ID |

Send the JWT in the `Authorization` header:

```
Authorization: Bearer <accessToken>
```

### Todos

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `PATCH` | `/todos/:id/complete` | No | Mark a todo as completed |

**Response (200):**

```json
{
  "success": true,
  "data": {
    "todo": {
      "id": "uuid",
      "title": "Buy groceries",
      "completed": true,
      "createdAt": "...",
      "updatedAt": "..."
    }
  }
}
```

**Errors:**

| Status | Condition |
|--------|-----------|
| `404` | Todo with the given `id` does not exist |
| `400` | Invalid `id` parameter |

## Project structure

```
src/
├── config/          # Environment validation
├── controllers/     # HTTP request/response handling
├── middleware/      # Auth, validation, errors
├── models/          # Domain types and repository
├── routes/          # Route definitions (no business logic)
├── services/        # Business logic
├── utils/           # Shared helpers
├── app.ts           # Express application setup
└── server.ts        # Entry point
tests/               # Jest unit and integration tests
```

## Production notes

- Set `NODE_ENV=production` and use a strong, unique `JWT_SECRET`.
- Run `npm run build` then `npm start` (or deploy `dist/` with a process manager).
- User data is stored in-memory by default; swap `InMemoryUserRepository` for a database-backed implementation for persistence.
- Security middleware: Helmet, CORS, request size limits, structured logging (Pino).

## License

MIT
