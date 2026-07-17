# Combo Campus OS — Placement Dashboard

A placement management dashboard built for **Combo Campus OS**, a SaaS platform connecting colleges, students, and recruiters. This module (Team 3) covers placement analytics — placement percentage, eligible students, company visits, salary reports, and interview analytics.

## Tech Stack

- React.js (Vite)
- JavaScript (ES6+)
- [Recharts](https://recharts.org/) — charts (bar, line, pie)
- [Lucide React](https://lucide.dev/) — icons
- CSS3 (inline styling, no external framework)

## Project Structure

```
my-react-app/
│── public/
│── src/
│   ├── App.jsx                 # Root component, renders the dashboard
│   ├── main.jsx                 # React entry point
│   ├── index.css                # Base global styles
│   ├── PlacementDashboard.jsx    # Main dashboard component
│   ├── placementData.json        # Demo data (KPIs, departments, drives, etc.)
│── .env                          # Environment variables (not committed)
│── .gitignore
│── index.html
│── package.json
│── vite.config.js
```

## Features

- **KPI cards** — Placement %, Eligible Students, Company Visits, Average Salary
- **Department-wise Placement** — bar chart comparing eligible vs. placed students, filterable by department
- **Interview Analytics** — donut chart showing the applied → shortlisted → interviewed → offered funnel
- **Salary Reports** — 6-month average CTC trend line
- **Top Recruiters** — ranked list of companies by number of hires
- **Upcoming Campus Drives** — table of scheduled company visits with eligibility and status

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

A `.env` file is already included with placeholder values for local development:

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_NAME=Combo Campus OS
```

Update these once a real backend is connected. Vite only exposes variables prefixed with `VITE_` to the frontend, accessed via `import.meta.env.VITE_API_BASE_URL`.

### 3. Run the development server

```bash
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173`).

### 4. Build for production

```bash
npm run build
```

Output is generated in the `dist/` folder, ready to deploy.

## Deployment

This project is set up to deploy easily to **Netlify** or **Vercel**:

- **Vercel:** run `vercel` from the project root, or connect the GitHub repo via the Vercel dashboard.
- **Netlify:** run `netlify deploy`, or connect the GitHub repo via the Netlify dashboard. Build command: `npm run build`, publish directory: `dist`.

## Data

All data currently comes from `src/placementData.json` as demo/mock data. Replace this with real API calls once the backend is available — the component structure is already set up to make that swap straightforward.

## Team

**Team 3** — Divya Dharshini, Pavithralakshmi
Project: Combo Campus OS – Colleges & Companies Platform
