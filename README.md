# Shanix Digital Technologies — Multi-Page Website

Official multi-page website for **Shanix Digital Technologies** (*A House for Your Personalization*), built with **Vite**, **Tailwind CSS v4**, **Bootstrap 5** interactive primitives, and a **Node.js + Express** backend API, strictly preserving the MAC reference UI/UX.

## Architecture

- **Frontend (`/`):**
  - **30 HTML pages** bundled via Vite Multi-Page App (`vite.config.js`):
    - 13 main pages: `index.html`, `about.html`, `team.html`, `careers.html`, `services.html`, `portfolio.html`, `industries.html`, `testimonials.html`, `blog.html`, `contact.html`, `privacy-policy.html`, `terms-and-conditions.html`, `refund-policy.html`
    - 17 individual service detail pages under `services/*.html`
  - **Styles:** `src/styles/main.css` (Tailwind CSS v4 `@theme` design tokens + `@layer components`)
  - **Interactive Modules (`src/js/`):** `dropdowns.js`, `reveal.js`, `videoModal.js`, `cases.js`, `testimonials.js`, `newsletter.js`, `contactForm.js`
  - **Assets:** `public/images/shanix/` (official Shanix logo, partner badges, client logos, and team photos)
- **Backend (`backend/`):**
  - Node.js + Express (`backend/src/server.js`)
  - `POST /api/contact` — Zod-validated contact enquiries persisted to `backend/data/enquiries.json` and emailed via Nodemailer when SMTP is configured
  - `POST /api/newsletter` — Zod-validated newsletter subscriptions persisted to `backend/data/subscribers.json`
  - `GET /api/health` — Health check endpoint
  - Helmet security headers, CORS, and centralized error handling

## Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   cd backend && npm install
   ```
2. **Configure environment (optional for SMTP email notifications):**
   Copy `.env.example` to `backend/.env` and fill in your SMTP credentials.
3. **Start the backend API (port 5000):**
   ```bash
   cd backend
   npm run dev
   ```
4. **Start the frontend Vite dev server (port 5173, proxies `/api` to `5000`):**
   ```bash
   npm run dev
   ```

## Production Build & Serve

```bash
npm run build
cd backend && npm start
```
Express serves both `/api/*` and the compiled static `dist/` folder in production.
