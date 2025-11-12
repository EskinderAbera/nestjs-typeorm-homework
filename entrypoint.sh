set -e

echo "Waiting for PostgreSQL ($DATABASE_HOST:$DATABASE_PORT)..."
./wait-for-it.sh "$DATABASE_HOST" "$DATABASE_PORT"

echo "Running TypeORM migrations..."
npm run migration:run

echo "Starting NestJS..."
exec npm run start:prod