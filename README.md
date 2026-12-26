# Cœur Espoir

**Open-source platform for charities: needs, donations, events, volunteers, stock and public impact figures.**

[![CI](https://github.com/aachraf94/coeur-espoir/actions/workflows/ci.yml/badge.svg)](https://github.com/aachraf94/coeur-espoir/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Home page](docs/images/home.jpg)

> The interface is in French. The "Fondation Cœur Espoir" is fictional and no payment is ever collected.

## Features

- **Needs**: what the charity is looking for, by priority, with live progress
- **Donations**: money or in-kind pledges, confirmed by an administrator on reception
- **Events**: online registration that never exceeds the capacity, even with simultaneous requests
- **Stock**: every movement is logged and the level can never become negative
- **Members**: sign-up requests reviewed by an administrator, with volunteer, member and admin roles
- **Blog** and a public **impact** page built from confirmed donations only

![Impact page](docs/images/impact.jpg)

## Stack

Next.js 16 · React 19 · TypeScript · PostgreSQL · Prisma 7 · Better Auth · Zod · Tailwind CSS 4 · Vitest

## Getting started

You need Node.js 24+ and Docker.

```bash
git clone https://github.com/aachraf94/coeur-espoir.git
cd coeur-espoir
cp .env.example .env      # then set BETTER_AUTH_SECRET
npm install
docker compose up -d      # PostgreSQL
npm run db:deploy         # create the tables
npm run db:seed           # fictional demo data
npm run dev               # http://localhost:3000
```

No Docker? Run `npx prisma dev` and copy the URL it prints into `DATABASE_URL`.

The seed creates `admin@example.org`, `member@example.org` and `volunteer@example.org`.
Their password is the `SEED_PASSWORD` value of your `.env`.

## Project structure

```
src/app/         pages, layouts and server actions
src/features/    business rules, one folder per domain (validation + service)
src/components/  shared interface components
src/lib/         database client, authentication, helpers
prisma/          schema, migrations and demo data
tests/           unit tests and integration tests on a real PostgreSQL
docs/            architecture and decisions
```

See [docs/architecture.md](docs/architecture.md) for the design.

## Scripts

| Command                              | Purpose                                                    |
| ------------------------------------ | ---------------------------------------------------------- |
| `npm run dev`                        | Development server                                         |
| `npm test`                           | Tests (set `TEST_DATABASE_URL` to use a separate database) |
| `npm run lint` / `npm run typecheck` | Static checks                                              |
| `npm run db:migrate`                 | Create a migration after a schema change                   |

## Contributing

Contributions are welcome: read [CONTRIBUTING.md](CONTRIBUTING.md) and pick a
[good first issue](https://github.com/aachraf94/coeur-espoir/labels/good%20first%20issue).
If the project helps you, a star makes it easier for other charities to find it.

## History and credits

This is a complete rewrite of [CharityWebsite](https://github.com/aachraf94/CharityWebsite), a second-year project at ESI Algiers by
[Achraf Abdelkebir](https://github.com/aachraf94), [Sami Baiteche](https://github.com/Samibaiteche),
[Amine Melzi](https://github.com/Amine1820), [Chamel Nadir Bouacha](https://github.com/Chamiln17),
[Mohamed Aniss Benstaali](https://github.com/AnissBenstaali) and [Yahia Abdeldjalil Benyahia](https://github.com/yahiaDZz).

The move to an ORM was proposed by Chamel Nadir Bouacha. The rewrite is developed with AI assistance.

## License

[MIT](LICENSE)
