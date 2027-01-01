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
## Screenshots

### Login
![Login](./screenshots/Login.png)

### Dashboard
![Dashboard](./screenshots/Dashboard.png)

### Flats
![Flats](./screenshots/Flats.png)

### Dues
![Dues](./screenshots/Dues.png)

## Known limitations
- Single admin account, with no resident login
- Flats and expenses cannot be edited or deleted
- Changing a fee would not update dues already generated
- No online payments, notifications, pagination or login rate limiting
- The token is kept in localStorage
- No automated frontend tests

## AI development experience
Starter code and setup guidance came from an AI assistant (Claude). Code0 was used for the tasks below.

### Code0 learning and verification checklist

Use Code0 to make each change, then inspect the resulting code and run the relevant checks yourself. Record only results you have actually verified; do not mark a task complete just because Code0 generated code.

#### 1. Validate the `paid` field on the dues API

**Prompt for Code0**

> Add a server API test showing that `PATCH /api/dues/:id` returns HTTP 400 when the request body contains `paid: "yes"`. Follow the existing test conventions and avoid changing unrelated behavior.

**My verification**
- [ ] Read the new test and confirm it sends the string `"yes"` as `paid`.
- [ ] Run `npm test` from the `server` directory.
- [ ] Confirm the test passes and record the actual output below.

#### 2. Share the `currentMonth` helper

**Prompt for Code0**

> `Dues.jsx` and `Dashboard.jsx` repeat the `currentMonth` code. Move the shared logic into `client/src/month.js`, update both components to import it, and preserve the existing behavior.

**My verification**
- [ ] Read `client/src/month.js` and both updated imports.
- [ ] Confirm both screens still render and show the correct current-month data in the running app.
- [ ] Check the client build with `npm run build` from the `client` directory.

#### 3. Understand why dues generation does not create duplicates

**Question for Code0**

> Why does generating dues twice not create duplicates? Explain the relevant code and point to the exact places in `routes.js` and `models.js`.

**What the explanation should identify**
- `server/src/routes.js` uses `$setOnInsert` with `upsert` so an existing matching dues record is not overwritten and a record is inserted only when no match exists.
- `server/src/models.js` defines a unique index for the flat-and-month combination, providing a database-level safeguard against duplicates.

**My verification**
- [ ] Open `server/src/routes.js` and locate the `$setOnInsert` and `upsert` logic.
- [ ] Open `server/src/models.js` and locate the unique index.
- [ ] Explain in my own words how the route logic and unique index work together.

#### 4. Understand `useEffect` in `Flats.jsx` and improve the duplicate message

**Prompt for Code0**

> In `client/src/pages/Flats.jsx`, explain how `useEffect` works and how the flat list updates after adding a flat. Then make the small UI change of replacing the duplicate-flat message with exactly: `This flat number already exists`.

**My verification**
- [ ] Read the `useEffect` explanation and trace the state or API calls that load and refresh the flat list.
- [ ] Add a new flat in the UI and confirm it appears in the list.
- [ ] Try adding the same flat number again and confirm the exact duplicate message appears.

#### 5. Trace the login request from React to Express

**Question for Code0**

> Explain how the login request travels from `client/src/pages/Login.jsx` to `server/src/auth.js` and how the response returns. Include the role of `client/vite.config.js`.

**What the explanation should cover**
- `Login.jsx` submits the login details through the shared API helper in `client/src/api.js`.
- The client sends the request to the `/api` path.
- `client/vite.config.js` proxies `/api` requests to the backend on port `5000` during development.
- `server/src/app.js` routes `POST /api/login` to the `login` handler imported from `auth.js`.
- `auth.js` handles authentication and sends the response back through Express to the client.

**My verification**
- [ ] Read `Login.jsx`, `api.js`, `vite.config.js`, `app.js`, and `auth.js` in that order.
- [ ] Sign in through the running app and confirm the request succeeds with valid credentials.
- [ ] Confirm invalid credentials produce the expected error in the UI.
- [ ] Explain the request and response path in my own words.

#### 6. Line-by-line explanation and interview practice

**Prompt for Code0**

> Explain the selected code line by line in simple language. Then ask me three interview questions about it, one at a time. Let me answer in my own words before showing the explanation. If I cannot explain something, simplify it and ask me again.

**My verification**
- [ ] Give my own explanation before checking Code0's answer.
- [ ] Answer all three interview questions without copying the explanation.
- [ ] Revisit any line or concept I could not explain clearly.

#### Verification log

Fill this table after completing the tasks. Include actual test output or observable behavior rather than assumptions.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| PATCH dues validation (`paid: "yes"`) | Added a 400-response API test. | TODO: Read test and run `npm test` in `server`. | TODO: Record actual result. |
| Shared `currentMonth` helper | Extracted helper to `client/src/month.js` and updated both screens. | TODO: Inspect imports, run client build, and check both screens. | TODO: Record actual result. |
| Duplicate dues prevention | Explained `$setOnInsert`, `upsert`, and the unique flat/month index. | TODO: Verify `routes.js` and `models.js` directly. | TODO: Record explanation in my own words. |
| Flats effect and duplicate message | Explained `useEffect` and changed the duplicate-flat message. | TODO: Add a flat and try the same flat number again. | TODO: Record observed behavior. |
| Login request flow | Explained the path through `Login.jsx`, `api.js`, Vite proxy, Express, and `auth.js`. | TODO: Inspect each file and test valid/invalid login. | TODO: Record actual result. |
| Line-by-line and interview practice | Explained selected code and asked three interview questions. | TODO: Answer independently and review unclear concepts. | TODO: Record learning outcome. |
