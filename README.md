# Tasks

A small Next.js app that stores tasks in PostgreSQL. The browser uses the
Next.js API routes; only server-side code connects to the database.

## Run with Docker Compose

1. Copy `.env.example` to `.env`.
2. Build the app image with `docker compose build app`.
3. Create the database tables with `docker compose run --rm app npm run db:deploy`.
   Compose starts PostgreSQL and waits for it to be healthy first.
4. Start the app with `docker compose up -d app`.

Open [http://localhost:3000](http://localhost:3000). The container connects to
PostgreSQL using the Compose service name `db`; the host-side port mapping is
only for tools connecting from your computer. Tasks remain in the PostgreSQL
volume when the app or database container restarts.

To run Next.js on your computer instead, install dependencies with
`npm install`, start only the database with `docker compose up -d db`, apply
migrations with `npm run db:migrate`, and run `npm run dev`.

For a hosted PostgreSQL provider, set `DATABASE_URL` to its runtime connection
string and `DIRECT_URL` to its direct connection string in `.env`. Providers
often give a pooled URL for application traffic and a direct URL for schema
migrations. Do not commit `.env` or put database credentials in browser code.

## Database workflow

- Edit `prisma/schema.prisma` to change the data model.
- Run `npm run db:migrate -- --name describe_change` during development.
- Apply committed migrations in deployment with `npm run db:deploy`.
- Inspect local data with `npm run db:studio`.

Before exposing this example to real users, add authentication and scope every
task query and mutation to its owner's ID. Also configure production backups,
use a least-privilege database account, and store connection strings in your
hosting provider's secret manager.
