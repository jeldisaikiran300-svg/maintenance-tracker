# Maintenance Tracker

A MERN app for small apartment associations to track monthly maintenance dues and expenses, replacing error-prone spreadsheets.

## Features
- Admin login (JWT, hashed passwords)
- Add and list flats with a monthly fee
- Generate monthly dues without duplicates, and mark them paid or unpaid
- Record expenses
- Monthly dashboard: collected, pending, spent and net balance
- Validation and error messages

## Technologies
MongoDB, Mongoose, Express, React, Vite, Node.js, JSON Web Tokens, bcryptjs, Node test runner, Supertest

## Architecture
React (client) → `/api` requests → Express (server) → MongoDB

- `client/src/pages`: one component per screen
- `client/src/api.js`: shared request and session handling
- `server/src`: `app.js` (setup and errors), `auth.js`, `routes.js`, `models.js`, `summary.js`
- A unique index on flat and month prevents duplicate dues.

## Setup
Requirements: Node.js 20.19+ or 22.12+, and MongoDB (local or Atlas).

```bash
git clone https://github.com/jeldisaikiran300-svg/maintenance-tracker.git
cd maintenance-tracker/server
npm install
cp .env.example .env   # Windows: copy .env.example .env
```

Set `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env`.

## Run
Terminal 1, in `server`:

```bash
npm run seed
npm run dev
```

Terminal 2, in `client`:

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Tests
Run `npm test` in `server`. API tests use the `maintenance_test` database on the `MONGO_URI` server and clear its records.

## Screenshots
<!-- Add images to a screenshots folder, then keep these lines -->
![Login](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)
![Flats](screenshots/flats.png)
![Dues](screenshots/dues.png)

## Known limitations
- Single admin account, with no resident login
- Flats and expenses cannot be edited or deleted
- Changing a fee would not update dues already generated
- No online payments, notifications, pagination or login rate limiting
- The token is kept in localStorage
- No automated frontend tests

## AI development experience
Starter code and setup guidance came from an AI assistant (Claude). Code0 was used for the tasks below.

### Code0 tasks
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| TODO | TODO | TODO | TODO |
| TODO | TODO | TODO | TODO |
| TODO | TODO | TODO | TODO |
