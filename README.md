<p align="center">
  <img src="frontend/public/varkyro-logo.svg" width="120" alt="VARKYRO ONLINE logo">
</p>

<h1 align="center">VARKYRO ONLINE AI BUILDER</h1>

VARKYRO ONLINE (VARKYRO BUILDER) is a web application that turns a plain-language prompt into a React or Node.js project. You can read and edit the generated code, run it in the browser and refine it through chat.

## Inside the platform

<p align="center">
  <a href="#homepage">Homepage</a> · <a href="#dashboard">Dashboard</a> · <a href="#ai-coding-workspace">AI coding workspace</a> · <a href="#ai-chat-and-prompt-composer">AI chat and prompt composer</a> · <a href="#code-editor-and-file-explorer">Code editor and file explorer</a> · <a href="#live-preview">Live preview</a> · <a href="#login-and-signup">Login and signup</a>
</p>

### Homepage

Describe an idea in the prompt box and start building.

> Screenshot not yet captured.

### Dashboard

Start new work and reopen saved projects from the sidebar.

> Screenshot not yet captured.

### AI coding workspace

Chat, code and preview in one place.

> Screenshot not yet captured.

### AI chat and prompt composer

Pick a model and mode, attach files or speak your prompt.

> Screenshot not yet captured.

### Code editor and file explorer

Browse and edit every generated file in Monaco.

> Screenshot not yet captured.

### Live preview

Run the project in the browser with a terminal alongside.

> Screenshot not yet captured.

### Login and signup

Sign in with Google, GitHub or an emailed code.

> Screenshot not yet captured.

## Features

- Streaming code generation with three modes: **Auto** (plan, build, check, fix), **Plan** (approve a plan first) and **Manual**.
- Static checks on generated output, with up to two automatic fix rounds in Auto mode.
- Model choice: Gemini 2.5 Flash, Gemini 2.5 Pro, GPT-OSS 120B (Groq) or smart routing.
- Image and PDF attachments, text-file attachments, and voice input in supporting browsers.
- Builder workspace with chat, file explorer, Monaco editor, terminal and live preview.
- Export to ZIP, push to GitHub and publish a static web build.
- Sign-in with Google, GitHub or an emailed one-time code.
- Projects saved in the browser (localStorage), up to 24.
- Razorpay checkout for paid plans.

## Architecture

```text
Browser: React + Vite frontend (port 5173)
  |- WebContainer: installs and runs the generated project
  |
  |  HTTP and server-sent events
  v
Backend: Express + TypeScript (port 3000)
  |- Gemini and Groq: code generation
  |- MongoDB: users, one-time codes, payments
  |- Gmail SMTP: one-time codes
  |- Google and GitHub OAuth, GitHub API
  |- Razorpay: payments
  |- Cloudflare R2: attachments and published sites
```

## Project structure

```text
.
|- LICENSE
|- README.md
|- backend/
|  |- .env.example
|  `- src/
|     |- index.ts        Server entry point
|     |- Router/         API routes
|     |- controllers/    Request handlers
|     |- services/       Generation, checks, OTP, tokens
|     |- config/         Database, AI clients, mail, storage
|     |- middleware/     Auth and database guards
|     |- models/         MongoDB models and types
|     |- types/          Shared types
|     `- defaults/       React and Node starter templates
`- frontend/
   |- public/            Logo and images
   `- src/
      |- pages/          Home, Builder, Preview, OAuth callback
      |- components/     UI, auth, billing and builder parts
      |- hooks/          WebContainer runtime
      |- context/        API base URLs
      `- utils/          Stream parsing, drafts, projects
```

## Technologies

| Area | Main packages |
|---|---|
| Frontend | React 19, Vite 6, Tailwind CSS 4, Motion, React Router 7, Monaco Editor, WebContainer API, fflate, Axios |
| Backend | Express 4, TypeScript 5, Mongoose 9, jsonwebtoken, bcrypt, Nodemailer |
| Services | Google GenAI SDK, Groq SDK, AWS S3 SDK (for R2) |

See each `package.json` for the full dependency list.

## Installation

You need Node.js 20.19 or later, npm and a MongoDB database.

```bash
cd backend
npm install
cd ../frontend
npm install
```

## Environment variables

Copy `backend/.env.example` to `backend/.env` and fill in your values. Never commit this file.

| Variable | Purpose |
|---|---|
| `PORT` | Backend port (default 3000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Signs sessions and protects stored GitHub tokens |
| `FRONTEND_URL`, `BACKEND_URL` | Public addresses, used for redirects |
| `GEMINI_API_KEY`, `GROQ_API_KEY` | AI providers |
| `EMAIL`, `EMAIL_PASS` | Gmail address and App Password |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in |
| `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET` | GitHub sign-in and push |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_CURRENCIES` | Payments |
| `R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY` | Uploads and publishing |

Create `frontend/.env` (for Netlify, set the same variable in the dashboard):

```env
VITE_BACKEND_URL=http://localhost:3000
# Optional. Defaults to <VITE_BACKEND_URL>/api/auth
# VITE_AUTH_URL=
```

## Running

In one terminal:

```bash
cd backend
npm run dev
```

In another:

```bash
cd frontend
npm run dev
```

Open http://localhost:5173.

## AI providers

Put your Gemini and Groq keys in `backend/.env`. Gemini 2.5 Pro needs a paid key and falls back to Flash. Google now routes Gemini 2.5 Flash and Pro requests to newer models at their rates; check the [deprecations page](https://ai.google.dev/gemini-api/docs/deprecations).

**Warning:** the generation endpoints (`/api/template`, `/api/chat`, `/api/chat/stream`) do not require sign-in. Restrict them before exposing the server publicly, or others can use your API credits.

## Authentication and database

- Set `MONGO_URI` and `JWT_SECRET`.
- Google redirect URI: `http://localhost:3000/api/auth/google/callback`
- GitHub callback URL: `http://localhost:3000/api/auth/github/callback`
- For payments, set the Razorpay webhook to `<BACKEND_URL>/api/billing/webhook`.

## Builder, editor and live preview

The builder at `/editor` streams generated files into the Monaco editor and runs them in a WebContainer. Edits are reflected in the preview. The preview can also open in its own tab. `/editor` and `/preview` need cross-origin isolation headers, set in `frontend/vite.config.js` and `frontend/vercel.json`.

## Development and troubleshooting

- Frontend: `npm run lint`, `npm run build`. Backend: `npm run build`.
- "Can't reach the server": start the backend and check `VITE_BACKEND_URL`.
- Sign-in unavailable: check `MONGO_URI` and database access.
- No email code: `EMAIL_PASS` must be a Google App Password.
- Preview does not start: use a current Chromium-based browser and read the terminal panel.
- Uploads or publishing fail: check the `R2_*` values.

## Deployment (Netlify frontend + Render backend)

The frontend and backend deploy separately. `netlify.toml` (repo root) and
`render.yaml` (repo root) already contain the settings below.

### Netlify (frontend)

| Setting | Value |
|---|---|
| Base directory | `frontend` |
| Build command | `npm run build` |
| Publish directory | `dist` |

- SPA fallback in `netlify.toml`: `/* -> /index.html (200)` so React Router
  routes (`/login`, `/signup`, `/dashboard`, `/editor`, `/preview`,
  `/oauth/callback`) do not return 404 on refresh/deep-link.
- Headers in `netlify.toml`: `Cross-Origin-Embedder-Policy: require-corp` and
  `Cross-Origin-Opener-Policy: same-origin` on `/editor`, `/editor/*`,
  `/preview`, `/preview/*` only (WebContainer isolation; mirrors
  `frontend/vite.config.js` and `frontend/vercel.json`).
- Environment variable: `VITE_BACKEND_URL=https://varkyro-backend.onrender.com`
  (your Render URL, no trailing slash). It is read in
  `frontend/src/context/ApiContext.jsx` and baked in at build time — redeploy
  after changing it. `VITE_AUTH_URL` is optional (defaults to
  `<VITE_BACKEND_URL>/api/auth`). Never put secrets in `VITE_` variables.

### Render (backend)

| Setting | Value |
|---|---|
| Root directory | `backend` |
| Build command | `npm install && npm run build` |
| Start command | `npm start` |
| Health check path | `/` |

- The server listens on `process.env.PORT` (`backend/src/index.ts`); Render
  injects `PORT` automatically — do not set it manually.
- Required env vars (dashboard, never committed): `MONGO_URI`, `JWT_SECRET`,
  `GEMINI_API_KEY`, `GROQ_API_KEY`, `EMAIL`, `EMAIL_PASS`,
  `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GITHUB_CLIENT_ID`,
  `GITHUB_CLIENT_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`,
  `RAZORPAY_WEBHOOK_SECRET`, `RAZORPAY_CURRENCIES`, `R2_ACCOUNT_ID`,
  `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`.
- URL env vars: `FRONTEND_URL=https://<your-site>.netlify.app` and
  `BACKEND_URL=https://varkyro-backend.onrender.com` (comma-separate extra
  frontend origins if needed). CORS allows `FRONTEND_URL` origins plus
  localhost. OAuth callbacks are built from these:
  `<BACKEND_URL>/api/auth/google/callback`,
  `<BACKEND_URL>/api/auth/github/callback`,
  `<BACKEND_URL>/api/auth/github/callback/connect` — register the deployed
  callback URLs in the Google/GitHub OAuth apps.
- Razorpay webhook: `<BACKEND_URL>/api/billing/webhook`.
- Note: the backend crashes at startup if `GROQ_API_KEY` (or `GEMINI_API_KEY`)
  is missing, because the AI clients are created at import time. Set them
  before the first deploy.

## License

See [LICENSE](LICENSE). The project's license terms are not yet specified.

The original project was written by Satyabrata Pradhan, whose earlier README stated it was available under the MIT License.
