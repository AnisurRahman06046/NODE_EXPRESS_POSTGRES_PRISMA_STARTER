# Node.js Express Prisma REST API Boilerplate

Production-ready REST API boilerplate built with Node.js, Express, TypeScript, and Prisma ORM.

## Features

- **TypeScript** - Type-safe development
- **Express.js** - Fast, minimalist web framework
- **Prisma ORM** - Type-safe database access with PostgreSQL
- **Security** - Helmet, CORS, rate limiting
- **Validation** - Zod schema validation
- **Error Handling** - Centralized error handling with custom error classes
- **Logging** - Winston logger with file rotation
- **Testing** - Jest with supertest for API testing
- **Docker** - Docker and docker-compose support
- **Health Checks** - Kubernetes-ready health endpoints

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd node-express-prisma-restapi

# Install dependencies
npm install

# Copy environment file
cp .env.examples .env

# Update .env with your database credentials

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Start development server
npm run dev
```

### Using Docker

```bash
# Start all services (API + PostgreSQL)
npm run docker:up

# Stop services
npm run docker:down
```

## Project Structure

```
src/
├── app/
│   ├── config/          # Environment configuration
│   ├── errors/          # Custom error classes
│   ├── interfaces/      # TypeScript interfaces
│   ├── middlewares/     # Express middlewares
│   ├── modules/         # Feature modules (routes, controllers, services)
│   ├── routes/          # Route definitions
│   └── utils/           # Utility functions
├── lib/
│   └── prisma.ts        # Prisma client instance
├── app.ts               # Express app setup
└── server.ts            # Server entry point
tests/                   # Test files
prisma/
├── schema.prisma        # Database schema
└── migrations/          # Database migrations
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests |
| `npm run test:coverage` | Run tests with coverage |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run docker:up` | Start Docker containers |
| `npm run docker:down` | Stop Docker containers |

## API Endpoints

### Health Checks

| Endpoint | Description |
|----------|-------------|
| `GET /health` | Basic health check |
| `GET /ready` | Readiness check (includes DB) |
| `GET /live` | Liveness check with metrics |

### Orders API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/orders` | Create order |
| `GET` | `/api/v1/orders` | Get all orders |
| `GET` | `/api/v1/orders/:id` | Get order by ID |
| `PATCH` | `/api/v1/orders/:id` | Update order |
| `DELETE` | `/api/v1/orders/:id` | Delete order |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production/test) | development |
| `PORT` | Server port | 5000 |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `CORS_ORIGIN` | Allowed CORS origins (* or comma-separated) | * |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in ms | 900000 |
| `RATE_LIMIT_MAX` | Max requests per window | 100 |

## Error Handling

The API uses standardized error responses:

```json
{
  "success": false,
  "message": "Error message",
  "errorSources": [
    {
      "path": "field",
      "message": "Specific error message"
    }
  ]
}
```

### Available Error Classes

- `BadRequestError` (400)
- `UnauthorizedError` (401)
- `ForbiddenError` (403)
- `NotFoundError` (404)
- `ConflictError` (409)
- `ValidationError` (422)
- `TooManyRequestsError` (429)
- `InternalServerError` (500)
- `ServiceUnavailableError` (503)

## Adding New Modules

1. Create a new folder in `src/app/modules/`
2. Add the following files:
   - `module.interface.ts` - Zod schemas and TypeScript types
   - `module.service.ts` - Business logic
   - `module.controller.ts` - Request handlers
   - `module.routes.ts` - Route definitions
3. Register routes in `src/app/routes/index.ts`

## Security Features

- **Helmet** - Sets security HTTP headers
- **Rate Limiting** - Prevents brute force attacks
- **CORS** - Configurable cross-origin resource sharing
- **Request Size Limits** - Prevents large payload attacks
- **Input Validation** - Zod schema validation on all inputs
- **SQL Injection Protection** - Prisma ORM parameterized queries

## Production Deployment

### Build

```bash
npm run build
```

### Environment

Set `NODE_ENV=production` and configure all required environment variables.

### Docker

```bash
docker-compose -f docker-compose.yml up -d
```

### Health Checks

Configure your load balancer/orchestrator to use:
- Liveness probe: `GET /live`
- Readiness probe: `GET /ready`

## License

ISC
