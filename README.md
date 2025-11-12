# NestJS TypeORM Service (Users, Products, Transactions)

This repository contains a complete NestJS service using TypeORM and PostgreSQL. It implements:

- `POST /users` - create a user
- `POST /products` - create a product
- `PUT /products/adjust` - adjust product quantity atomically and create a transaction record
- `GET /status/:productId` - get product status
- `GET /transactions` - list transactions (pagination)

## Quick start (Docker)

1. Copy `.env.example` to `.env` if you want to tweak env values.
2. Build and run with Docker Compose:

```bash
docker-compose up --build
```

The API will be available at `http://localhost:3000`.

## Run locally (requires Node 18+)

```bash
npm install
# run migrations
npx typeorm migration:run -d src/data-source.ts
# start
npm run start:dev
```

## Migrations

Migrations are located in `src/migrations`. To run them:

```bash
npx typeorm migration:run -d src/data-source.ts
```

To revert:

```bash
npx typeorm migration:revert -d src/data-source.ts
```

## Example requests

Create user:

```bash
curl -X POST http://localhost:3000/users -H 'Content-Type: application/json' -d '{"name":"Alice","email":"alice@example.com"}'
```

Create product:

```bash
curl -X POST http://localhost:3000/products -H 'Content-Type: application/json' -d '{"name":"Widget","description":"Demo","quantity":100}'
```

Adjust product:

```bash
curl -X PUT http://localhost:3000/products/adjust -H 'Content-Type: application/json' -d '{"productId":"<id>","change":-10,"reason":"order #1"}'
```

Get status:

```bash
curl http://localhost:3000/status/<productId>
```

List transactions:

```bash
curl http://localhost:3000/transactions?limit=20&offset=0
```

## Assumptions & trade-offs

- No authentication included; endpoints are open for demo.
- Product quantity is integer; change to numeric if fractional inventory is needed.
- Uses pessimistic locking (`SELECT FOR UPDATE`) in DB transactions to ensure concurrency-safety.
- Migrations implemented via TypeORM migration files (in `src/migrations`).

Swagger UI: http://localhost:3000/docs
