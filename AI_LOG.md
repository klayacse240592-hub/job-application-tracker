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