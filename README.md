# CareerLedger: Job Application Tracker

A full-stack MERN app to track job applications: add, edit, delete and filter applications by status, with a live dashboard of counts per status.

## Problem it solves
Job seekers apply to many companies and lose track of where each application stands. This app keeps every application, its status and notes in one place.

## Features
- Add, edit and delete job applications (company, role, status, applied date, notes)
- Filter the list by status (Applied, Interview, Offer, Rejected)
- Stats cards showing the count per status
- Form validation on the client and the server (including length limits)
- Loading and error states in the UI
- REST API with proper status codes (201, 400, 404, 500) and central error handling
- 9 automated API tests

## Tech stack
MongoDB (Atlas) · Express.js · React (Vite) · Node.js · Mongoose · Axios · Jest · Supertest · mongodb-memory-server

## Architecture
```
job-application-tracker/
  client/            React + Vite frontend
    src/api/         Axios calls to the backend
    src/components/  Form, list, stats cards
  server/            Express + Mongoose backend
    src/config/      Database connection
    src/models/      Application schema
    src/controllers/ Request handling and validation
    src/routes/      /api/applications routes
    src/middleware/  Central error handler
    tests/           Jest + Supertest tests
  docs/screenshots/
```
The React client calls the Express API, which reads and writes MongoDB through Mongoose.

## API
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/applications | Create |
| GET | /api/applications | List (optional `?status=`) |
| GET | /api/applications/stats | Counts per status |
| GET | /api/applications/:id | Get one |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and installation
Requirements: Node.js (LTS), a MongoDB Atlas cluster (or local MongoDB), Git.

```bash
git clone https://github.com/klayacse240592-hub/job-application-tracker.git
cd job-application-tracker

# Backend
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
# edit .env and set MONGO_URI to your own connection string
npm run dev               # http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## Running tests
```bash
cd server
npm test
```
Tests use an in-memory MongoDB, so no real data is touched. The first run downloads a MongoDB binary and can be slow.

## Screenshots
![Dashboard](docs/screenshots/dashboard.png)
![Filtered view](docs/screenshots/filtered-view.png)
![Edit state](docs/screenshots/edit-state.png)
![Tests passing](docs/screenshots/tests-passing.png)

## AI development experience (Code0)
I used the Code0 VS Code extension for these tasks. In each case I reviewed the plan before approving, then tested the result myself.

1. **Backend API.** I asked Code0 to build the Express + Mongoose API (model, controller, routes, validation, error handler). It planned, I approved, it built. I verified by creating records with POST requests, checking GET, `/stats`, the status filter, 400 responses for bad input and invalid IDs, and confirming documents in Atlas. Outcome: a working REST API. Code0's own security review flagged missing auth and open CORS, which I list under limitations.
2. **React frontend.** I asked for the UI with Axios, CRUD, filter, stats cards, validation and loading/error states. I verified add, edit, delete, filter and persistence after refresh in the browser. Outcome: a working full-stack app.
3. **Input limits and lint fix.** I asked for max lengths (company/role 100, notes 500) in the model, API and form, plus a fix for a `set-state-in-effect` lint warning. I verified long inputs are rejected by the UI and the API (400) and that lint reports 0 warnings. Outcome: safer input and clean lint.
4. **API tests.** I asked for Jest + Supertest tests with an isolated database. The first run failed because the MongoDB binary was still downloading; I re-ran after it finished and got 9/9 passing. I read each test to understand what it checks. Outcome: a repeatable test suite.

## Debugging and lessons learned
- Accidentally committed `server/.env`. I rotated the database password, untracked the file with `git rm --cached`, and added `.env.example`. The old value remains in git history but is no longer valid.
- Port 5000 was already in use from an old backend instance; stopped it and restarted.

## Known limitations
- No authentication: anyone with API access can create, edit or delete applications
- CORS is open to all origins
- No pagination or search
- Atlas Network Access is set to 0.0.0.0/0 for development
- `npm audit` reports vulnerabilities in the dev/test dependency tree
- Tests cover the API only, not the React components