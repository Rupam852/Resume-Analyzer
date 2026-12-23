# 🎯 Resunex.AI — Enterprise ATS Resume Analyzer

An AI-powered Applicant Tracking System (ATS) simulator and resume evaluator built with a **HeroUI** design system. Upload a resume, paste raw text, or scan a portfolio link to get an instant ATS compatibility score, missing keywords, red flags, and actionable structural feedback.

---

## ⚡ Core Features

- **🧠 Multi-Provider AI Engine:**
  - Supports **Groq** (`llama-3.3-70b-versatile`, `qwen`, etc.), **Google Gemini**, and **OpenAI** (`gpt-4o-mini`) — configurable via environment variables.
- **📥 Multi-Modal Resume Ingestion:**
  - **PDF Upload:** Dual-engine text extraction using `pdf-parse` with automatic `unpdf` (PDF.js) fallback for modern PDFs.
  - **Image OCR:** Optical Character Recognition for JPG/PNG resume uploads via `Tesseract.js`.
  - **Raw Text Paste:** Direct text evaluation without uploading files.
  - **Portfolio Link Crawler:** Extracts readable bio, projects, and experience from public portfolio URLs.
- **📊 Comprehensive ATS Report & Export:**
  - Overall ATS Match Score ring gauge, Shortlist Probability, Quantifiable Impact progress bar, Critical Red Flags, Strengths & Weaknesses, Missing Industry Keywords, and Structural Checklist.
  - **Export PDF:** Print-friendly, high-contrast CSS report export.
- **🔐 Google-Only OAuth & Abuse Protection:**
  - Passwordless **Continue with Google** authentication with automatic account creation and profile avatar sync.
  - **Daily Scan Credits:** Configurable daily credit limit (`DAILY_SCAN_CREDITS`, default `5`) with automatic daily reset.
  - **IP Rate Limiting:** Protects OAuth and AI endpoints (`oauthLimiter` & `analyzeLimiter`) against spam and multi-account credit bypass.
- **📜 Bounded History Ledger:**
  - Automatically retains the latest `MAX_SCANS_PER_USER` scans (default `10`) per user in PostgreSQL, with manual per-scan delete confirmation.
- **🎨 HeroUI Adaptive Light & Dark UI:**
  - Eye-friendly Light & Dark modes with `localStorage` persistence, shimmer skeleton loaders, and responsive mobile-to-desktop layouts.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19 (Vite), Tailwind CSS v4, Lucide Icons, Axios, HeroUI Design Tokens |
| **Backend** | Node.js, Express, Prisma ORM, Multer, `pdf-parse`, `unpdf`, `tesseract.js` |
| **Database** | PostgreSQL (Neon Serverless) |
| **Auth & Security** | Google OAuth 2.0, JWT, In-Memory IP Rate Limiter |
| **Deployment** | Vercel (Frontend + `/api` proxy) & Render (Backend) |

---

## ⚙️ Environment Variables

### 1. Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env` and configure:

```env
PORT=5000
MAX_SCANS_PER_USER=10
DAILY_SCAN_CREDITS=5

# PostgreSQL Database (Neon / Supabase / Local)
DATABASE_URL="postgresql://user:password@your-db-host/dbname?sslmode=require"

# Frontend URL for CORS and OAuth redirects
FRONTEND_URL="http://localhost:5173"

# Authentication Secrets
JWT_SECRET="replace-with-a-strong-random-secret"

# Google OAuth 2.0
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
# Optional: override auto-detected callback URL (or set to your Vercel proxy callback in production)
# GOOGLE_REDIRECT_URI="https://your-frontend.vercel.app/api/auth/google/callback"

# Dynamic AI Settings ("gemini", "openai", or "groq")
AI_PROVIDER="groq"
AI_MODEL_NAME="llama-3.3-70b-versatile"

# Set the API key for your chosen AI_PROVIDER
GROQ_API_KEY="your-groq-api-key"
GEMINI_API_KEY="your-gemini-api-key"
OPENAI_API_KEY="your-openai-api-key"
```

### 2. Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000
```

*(Optional frontend overrides: `VITE_CONTACT_EMAIL`, `VITE_GITHUB_REPO_URL`, `VITE_GITHUB_PROFILE_URL`.)*

> **Note for Vercel Deployment:** If you deploy your own fork on Vercel, update the `/api/(.*)` destination URL in `frontend/vercel.json` to point to your own backend URL, and add `https://your-app.vercel.app/api/auth/google/callback` to **Authorized redirect URIs** in Google Cloud Console.

---

## 🚀 Run Locally

### Prerequisites
- Node.js (v18+)
- A PostgreSQL database (e.g. Neon)

### 1. Start Backend
```bash
cd backend
npm install
npx prisma db push
npm run dev
```

### 2. Start Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.
