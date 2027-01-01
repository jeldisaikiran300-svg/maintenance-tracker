# Maintenance Tracker

A full-stack MERN application for small apartment communities to manage flats, monthly maintenance dues, payments, and shared expenses. It replaces manual spreadsheet tracking with a central dashboard and authenticated admin workflows.

> **Project repository:** https://github.com/jeldisaikiran300-svg/maintenance-tracker

## Features

- **Admin authentication:** Login with an email and password; the server verifies the password hash and issues a JWT.
- **Flat management:** Add flats with a flat number, owner name, and monthly maintenance fee; view the registered flats.
- **Monthly dues:** Generate dues for a selected month and avoid duplicate flat/month records.
- **Payment tracking:** Mark individual dues as paid or unpaid.
- **Expense tracking:** Record expenses against a month.
- **Dashboard:** View collected maintenance, pending dues, expenses, and net balance for a selected month.
- **Validation and error handling:** Validate request data and return appropriate HTTP errors for invalid input, duplicate records, missing records, and authentication failures.

## Technology stack

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React.js | Screens, forms, navigation, and UI state |
| Frontend tooling | Vite | Development server and production build |
| Backend | Node.js and Express.js | REST API and request handling |
| Database | MongoDB with Mongoose | Persistent storage and schema validation |
| Authentication | JSON Web Token (JWT) and bcryptjs | Token-based admin authentication and password hashing |
| Testing | Node.js test runner and Supertest | API and summary tests |

## Application architecture

```text
Browser
  |
  v
React + Vite (client)
  |  /api requests (Vite proxy during development)
  v
Express API (server)
  |-- auth.js       Login and JWT verification
  |-- routes.js     Flats, dues, expenses, and summary endpoints
  |-- models.js     Mongoose schemas and indexes
  |-- summary.js    Monthly totals calculation
  |
  v
MongoDB
```

### Project structure

```text
maintenance-tracker/
├── client/
│   ├── src/
│   │   ├── pages/          # Login, Dashboard, Flats, and Dues screens
│   │   ├── api.js          # Shared API request helper
│   │   ├── App.jsx         # Authentication state and page navigation
│   │   └── index.css       # Application styles
│   └── vite.config.js      # Vite configuration and /api proxy
├── server/
│   ├── src/
│   │   ├── app.js          # Express app and error handling
│   │   ├── auth.js         # Login and JWT middleware
│   │   ├── models.js       # MongoDB/Mongoose models
│   │   ├── routes.js       # REST API routes
│   │   ├── seed.js         # Creates or updates the admin account
│   │   ├── summary.js      # Dashboard calculations
│   │   └── index.js        # Server entry point
│   └── test/               # API and summary tests
└── screen_shorts/          # Application screenshots
```

## Setup and installation

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- MongoDB running locally or a MongoDB Atlas connection string
- Git

### 1. Clone the repository

```bash
git clone https://github.com/jeldisaikiran300-svg/maintenance-tracker.git
cd maintenance-tracker
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file by copying `.env.example`:

**Windows Command Prompt:**

```cmd
copy .env.example .env
```

**macOS/Linux:**

```bash
cp .env.example .env
```

Update `.env` with your own values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/maintenance
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
```

Use a strong, private JWT secret and admin password. Do not commit `.env` to GitHub.

### 3. Create the admin account

From the `server` directory, run:

```bash
npm run seed
```

The seed script creates the admin account or updates its password using the configured environment variables.

### 4. Start the backend

```bash
npm run dev
```

The API runs on `http://localhost:5000` by default.

### 5. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173** in your browser. Sign in using the admin email and password configured in `server/.env`.

## Running tests

API tests use the `maintenance_test` database on the MongoDB server specified by `MONGO_URI`. Make sure MongoDB is running and use a test-safe database configuration before running the tests, because the test setup clears test database records.

From the `server` directory:

```bash
npm test
```

To create a production frontend build, from the `client` directory:

```bash
npm run build
```

## Screenshots

### Login

![Maintenance Tracker login screen](./screen_shorts/Login.png)

### Dashboard

![Maintenance Tracker dashboard](./screen_shorts/Dashboard.png)

### Flats

![Maintenance Tracker flats screen](./screen_shorts/Flats.png)

### Dues

![Maintenance Tracker dues screen](./screen_shorts/Dues.png)

## Code0 AI development experience

I used the **[Code0 VS Code Extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0)** during development to understand existing code, implement focused changes, and support debugging and testing. I treated its suggestions as a starting point: I reviewed the generated changes and independently checked the relevant behavior.

| # | Development activity | How Code0 helped | What I independently verified | Outcome |
|---|---|---|---|---|
| 1 | Validate the dues payment API | Helped add a test for `PATCH /api/dues/:id` with an invalid value such as `paid: "yes"`. | Ran the server test suite and checked that the invalid value is rejected with HTTP 400. | **PASS** — invalid non-boolean payment values are rejected. |
| 2 | Reuse the current-month helper | Helped remove repeated current-month logic from the Dues and Dashboard screens and move it into a shared helper. | Checked the helper and imports, built the frontend, and checked both screens for the selected month behavior. | **PASS** — both screens use the shared month logic. |
| 3 | Prevent duplicate monthly dues | Explained the use of MongoDB upsert behavior and `$setOnInsert` together with a unique flat/month index. | Inspected the dues-generation route and Mongoose model, then generated dues more than once for the same month. | **PASS** — generating dues again does not create another record for the same flat and month. |
| 4 | Understand the Flats screen effect and duplicate handling | Explained the `useEffect` data-loading flow and helped update the duplicate-flat message. | Added a flat, confirmed it appeared in the list, and tried adding the same flat number again. | **PASS** — duplicate flat registration is rejected and the expected message is shown. |
| 5 | Trace the login request end to end | Explained how the Login component, shared API helper, Vite proxy, Express route, and authentication handler work together. | Inspected the relevant frontend and backend files and tested valid and invalid login credentials. | **PASS** — valid credentials authenticate and invalid credentials are rejected. |

## Known limitations and future improvements

- The application currently supports a single admin workflow; residents do not have individual accounts.
- Flats and expenses do not currently have edit or delete screens.
- Changing a flat's monthly fee does not automatically revise dues that have already been generated.
- Online payment processing, notifications, pagination, and login rate limiting are not implemented.
- The frontend stores the JWT in `localStorage`; a production deployment should review its token-storage and security approach.
- Automated frontend component and browser end-to-end tests are not included.

## Future improvements

- Add resident accounts and role-based permissions.
- Add edit/delete workflows with audit history.
- Add payment gateway integration and automated reminders.
- Add pagination, search, and exportable monthly reports.
- Add frontend and end-to-end tests.

## Author

**Sai Kiran**

GitHub: [jeldisaikiran300-svg](https://github.com/jeldisaikiran300-svg)
