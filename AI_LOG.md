# AI Development Log (Code0)

## Entry 1: Backend API (Express + Mongoose)

**Task:** Build the job application tracking backend.

**What I asked Code0:**
Create an Express + Mongoose backend with an Application model (company, role,
status, appliedDate, notes), CRUD routes, a /stats route, a status filter,
validation, proper status codes and a central error handler.

**What Code0 did:**
- Produced a plan that I reviewed and approved before any code was written
- Generated server.js, app.js, db.js, the model, controller, routes and error handler
- Ran its own security review of the code

**What I verified myself:**
- Started the server with `npm run dev` and confirmed it listens on port 5000
- Created a record with a POST request and confirmed it appears in the GET list
- Checked /stats and the ?status= filter
- Sent a POST with no company and a GET with the id 123, and confirmed I got 400 errors
- Confirmed the document exists in MongoDB Atlas (jobtracker database)
- Confirmed .env is ignored by Git

**Issues found:**
- (Write any real bug or mistake here, for example the missing "dev" script
  confusion, or anything you fixed in the code)
- Code0's security review noted: no authentication on create/update/delete,
  open CORS, no text length limits. I documented these as known limitations.

**Outcome:**
Working REST API connected to MongoDB, tested manually.
## Entry 2: React frontend

**What I asked Code0:** Build a React + Vite UI for the tracker with axios, add/edit/delete,
status filter, stats cards, validation, and loading/error states.

**What Code0 did:** Produced a plan I reviewed and approved, built the components, and ran
its own build and lint (one set-state-in-effect warning).

**What I verified myself:** Tested add, edit, delete, filter, stats and form validation in
the browser with the backend running; refreshed the page to confirm data persists in MongoDB.

**Outcome:** Working full-stack app.
## Entry 3: Input limits and lint fix

**Asked:** Add max lengths (company/role 100, notes 500) in model, API validation and form; fix the set-state-in-effect lint warning.
**Code0 did:** Updated model, validation, form and the loading effect; ran build and lint (no warnings).
**I verified:** 150-char input blocked in UI, direct API call returned 400 with a field message, lint clean, add/edit/delete/filter still work.
**Outcome:** Safer input handling, clean lint.