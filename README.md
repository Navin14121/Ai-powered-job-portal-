# HireReady AI — MERN Job Portal

HireReady AI is a career-readiness job portal built with **MongoDB, Express, React and Node.js**. It helps job seekers improve their chances before they apply: they can analyze their resume against a job description, get plain-language feedback on their code, and check their fundamentals with a timed assessment. Recruiters can post jobs and manage applications.

**The problem it solves:** many candidates don't know *why* their resume gets filtered out, whether their code is good enough, or how their skills compare. Recruiters, meanwhile, receive applications with no signal beyond a PDF. HireReady AI gives candidates concrete, beginner-friendly feedback and gives recruiters a structured way to review applicants.

## Screenshots

| | |
|---|---|
| **Candidate dashboard** — activity stats, career toolkit, recommended openings and recent applications | **Resume analyzer** — upload a PDF/DOCX and optionally paste a target job description |
| ![Candidate dashboard](docs/screenshots/candidate-dashboard.png) | ![Resume analyzer](docs/screenshots/resume-analyzer.png) |
| **Code analyzer** — language selector, editor and review panel (code is reviewed as text, never executed) | **5-minute assessment** — 10 questions with a live countdown timer |
| ![Code analyzer](docs/screenshots/code-analyzer.png) | ![Assessment](docs/screenshots/assessment.png) |

![Sign in](docs/screenshots/sign-in.png)


## Features
- **Authentication:** JWT registration and login with two roles, `candidate` and `recruiter`; session restored on refresh.
- **Jobs:** job listing and search; recruiters create jobs; candidates apply once per job and track their applications.
- **Recruiter tools:** review applicants for their own jobs and update application status.
- **Resume analyzer:** upload a PDF or DOCX (5 MB max), text extraction, job-description keyword matching and ATS-style feedback.
- **Code analyzer:** paste code, choose a language and get beginner-friendly feedback on issues, readability and improvements.
- **AI feedback:** resume and code feedback through the Gemini API when `GEMINI_API_KEY` is configured; clear fallback feedback is returned when it is not.
- **Assessments:** a five-minute, 10-question quiz with a countdown timer and server-side answer checking.
- **Candidate dashboard:** application count, resume and code review history, assessment history and recommended openings.

## Technologies
| Layer | Tools |
|---|---|
| Frontend | React, Vite, React Router, Axios, plain CSS |
| Backend | Node.js, Express, Mongoose, JWT, bcryptjs, Multer |
| Database | MongoDB (local or Atlas) |
| Resume parsing | `pdf-parse`, `mammoth` |
| AI | Gemini REST API (optional; the key stays on the server) |

## Architecture
```text
frontend/  (React SPA, Vite dev server)
   │  Axios → /api   (proxied to http://localhost:5000 in development)
   ▼
backend/   (Express REST API)
   ├─ routes → middleware (JWT auth, role checks, upload limits) → controllers
   ├─ models (Mongoose) ───────────────► MongoDB
   └─ AI service ──────────────────────► Gemini API (optional)
```
Main data: users, jobs, applications, resume/code analysis reports, assessment questions and results.

## Requirements
- Node.js 18 or newer
- MongoDB: a local instance or a MongoDB Atlas connection string
- Optional: a Gemini API key (free keys are available from Google AI Studio)

## Setup
1. **Create a MongoDB database** in MongoDB Atlas (free tier) or locally, and copy its connection string.
2. **Configure the backend.** Copy `backend/.env.example` to `backend/.env` and set your own values:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<db-user>:<db-password>@<cluster-host>/hireready
   JWT_SECRET=<a-long-random-string>
   GEMINI_API_KEY=<your-gemini-api-key>
   ```
   - For a local MongoDB use `MONGO_URI=mongodb://127.0.0.1:27017/hireready`.
   - `GEMINI_API_KEY` is optional; without it the app returns fallback feedback.
   - **Never commit `.env`**, and never paste real keys into the README, code or screenshots.
3. **Install dependencies** (run each in its own folder):
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

## Run
Use two terminals.
```bash
# Terminal 1: API on http://localhost:5000
cd backend
npm run dev

# Terminal 2: React app on http://localhost:5173
cd frontend
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173). The frontend proxies `/api` to `http://localhost:5000`.

## Demo workflow
1. Register a **candidate** account and sign in.
2. Browse **Find jobs** and apply.
3. Open **Resume AI**, upload a PDF/DOCX and optionally paste a job description.
4. Open **Code AI**, choose a language and request a review.
5. Open **Assessments** and complete the 5-minute quiz.
6. Register a second account as a **recruiter**, post a job, then review and update applications.

## API overview
| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me` |
| Jobs | `GET /api/jobs`, `POST /api/jobs`, `GET /api/jobs/:id` |
| Applications | `POST /api/jobs/:id/apply`, `GET /api/applications/mine` |
| Recruiter | `GET /api/recruiter/applications`, `PATCH /api/recruiter/applications/:id` |
| AI | `POST /api/ai/resume`, `POST /api/ai/code`, `GET /api/ai/history` |
| Assessments | `GET /api/assessments/questions`, `POST /api/assessments/submit`, `GET /api/assessments/history` |

## Validation, security and error handling
- Passwords are hashed with bcrypt; protected routes require a JWT; recruiter endpoints check the role.
- Resume uploads accept PDF and DOCX only, up to 5 MB.
- Gemini is called only from the backend, so the API key never reaches the browser.
- Without a Gemini key, the app returns deterministic fallback feedback instead of failing.
- Code submitted to the analyzer is treated as text and is **never executed**.
- Assessment answers are checked on the server.

## Testing checklist
Manual test plan for the main workflows (tick each one after you have run it):
- [ ] Candidate can register, log in and keep the session after a refresh.
- [ ] Recruiter can create a job; a candidate cannot.
- [ ] Candidate can apply once per job (a second attempt is rejected).
- [ ] Recruiter can update an application's status.
- [ ] PDF/DOCX upload rejects unsupported and oversized files.
- [ ] Resume and code reports are saved and appear in the history.
- [ ] Assessment auto-submits at five minutes and is scored on the server.

## Known limitations
- The ATS score is an **estimate** based on extracted text and keyword overlap, not a score from a real ATS vendor.
- AI suggestions are advisory and can be inaccurate.
- Without a Gemini key the feedback is generic fallback feedback.
- Scanned (image-only) resumes may not yield any text.
- Assessment questions are a seeded demo set; a real deployment needs a larger, randomized question bank.
- This is a technical-task MVP. Before production, add rate limiting, email verification, production file storage, malware scanning for uploads, pagination and automated integration tests.

## AI development experience (Code0)

**Tool:** Code0 [add version or plan name]

### How I used Code0
I gave Code0 a prompt describing the project: a MERN job portal with an AI resume analyzer, an AI code analyzer, five-minute micro-assessments, JWT authentication with candidate and recruiter roles, dashboards, job search, applications and saved reports. Code0 produced a development plan (see [`docs/code0-plan.md`](docs/code0-plan.md)) and started building the project. My Code0 tokens ran out before the work was finished, so I [describe how you completed and tested the rest].

### Specific tasks where I used Code0
1. **Planning and architecture:** I asked for a plan for the whole portal. Code0 proposed the folder structure, the MERN stack decisions, the roles, the data collections, the risks (key exposure, file-parsing errors, CORS/auth mistakes, AI cost) and a verification checklist. I [reviewed it and changed ...].
2. **Backend API:** Code0 generated [the Express server, MongoDB connection, Mongoose models and routes for auth, jobs, resumes, code review and assessments]. I [tested / fixed ...].
3. **Authentication and roles:** Code0 [implemented JWT login/registration with hashed passwords and candidate/recruiter roles]. I [verified ...].
4. **React frontend:** Code0 [created the sign-in, candidate dashboard, Resume AI, Code AI and Assessment pages]. I [adjusted ...].
5. **AI integration and resume parsing:** Code0 [wired Gemini on the backend so the key stays server-side, and added PDF/DOCX text extraction]. I [checked ...].

### What I did myself
- [Set up MongoDB and the `.env` file, and ran the backend and frontend locally]
- [A bug I found and fixed, with one concrete example]
- [Workflows I tested manually: register, apply to a job, upload a resume, run a code review, finish an assessment]
