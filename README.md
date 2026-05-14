# Finzla Category Limits

Small full-stack feature for creating category limits and comparing them with activity records.

## Stack

- Frontend: Next.js + React + TypeScript + Tailwind CSS
- Backend: Node.js + Express + TypeScript
- Storage: in-memory repositories with seeded mock data
- Tests: Vitest for domain calculation rules

## Project Structure

```text
backend/
  src/domain/          usage/status rules and shared models
  src/repositories/    in-memory data access
  src/routes/          REST endpoints
  src/data/            seed limits and activities
  test/                basic domain tests
frontend/
  app/                 Next.js app router entry points
  src/api/             typed API client
  src/components/      form and table components
```

## Setup

```bash
npm install
npm run dev
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:4000`

## Useful Commands

```bash
npm test
npm run build
npm run dev:api
npm run dev:web
```

## API

### `GET /limits`

```json
{
  "data": [
    {
      "id": "limit-food",
      "category": "Food",
      "amount": 500,
      "currency": "NGN",
      "createdAt": "2026-05-01T08:00:00.000Z"
    }
  ]
}
```

### `POST /limits`

Request:

```json
{
  "category": "Utilities",
  "amount": 250,
  "currency": "NGN"
}
```

Response:

```json
{
  "data": {
    "id": "generated-id",
    "category": "Utilities",
    "amount": 250,
    "currency": "NGN",
    "createdAt": "2026-05-14T12:00:00.000Z"
  }
}
```

### `GET /activities`

```json
{
  "data": [
    {
      "id": "activity-1",
      "category": "Food",
      "description": "Lunch at cafeteria",
      "amount": 120,
      "occurredAt": "2026-05-06T12:30:00.000Z"
    }
  ]
}
```

### `GET /limit-summary`

```json
{
  "data": [
    {
      "limit": {
        "id": "limit-transport",
        "category": "Transport",
        "amount": 200,
        "currency": "NGN",
        "createdAt": "2026-05-01T08:00:00.000Z"
      },
      "usage": 180,
      "percentageUsed": 90,
      "remaining": 20,
      "status": "Warning"
    }
  ]
}
```

## Status Rules

- `On Track`: usage is below 80%.
- `Warning`: usage is between 80% and 100%, inclusive.
- `Exceeded`: usage is above 100%.

## Explanation

The backend exposes simple REST endpoints for limits, activities, and summary data. Limits are kept in an in-memory repository, while activity records are seeded mock data. The usage calculation sits in a small domain module so it can be tested without starting the server. The frontend calls the API, displays current activities and summaries, and lets a user create a new category limit.

## Assumptions

- Activity records are read-only for this version.
- Category matching is case-insensitive.
- Currency defaults to `NGN`.

## Decisions

- I used TypeScript on both sides to keep request and response shapes clear.
- I used in-memory storage because the brief allowed it and it keeps the assessment focused on structure.

## Rejected Alternative

I did not add PostgreSQL or Prisma because persistence setup would add more weight than this feature needs.

## Failure Scenario

Newly created limits are lost when the API restarts. The next improvement would be swapping the repository with SQLite while keeping the route and domain layers the same.
