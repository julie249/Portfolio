# Julie Kumari — 3D Full-Stack (MERN) Portfolio

A production-ready personal portfolio website built with **React 18**, **Three.js (`@react-three/fiber` + `@react-three/drei`)**, **Tailwind CSS**, **Framer Motion**, **Lenis**, **Node.js**, **Express.js**, and **MongoDB / Mongoose**.

## Links
- **GitHub**: https://github.com/julie249
- **LinkedIn**: https://www.linkedin.com/in/julie-kumari-765693360/
- **Email**: rai.julie.993@gmail.com

## Key Features

- **Strictly 3 Curated CV Projects**: `SyncBoard`, `Trip-Pulse`, and `Disaster Mate`, enriched with live GitHub metadata (stars, forks, languages, last updated, README setup snippet) via an allow-list in `server/src/config/github.js`.
- **Juli-Bot 3D Mascot & Companion**:
  - Stylized Three.js robot in the Hero tech room (waves on load, tracks cursor, blinks).
  - Persistent bottom-right 3D companion changing pose per section, with offline quick-action chat bubble, Konami code dance, double-click 360 spin, and card-hover look-at.
- **Rich Case-Study Modal & Image Pipeline**:
  - 4-tab case-study modal (`Overview`, `Features`, `Tech & Architecture`, `Gallery` with browser/phone device frames & lightbox zoom).
  - 3-theme switcher (`Cyber Neon`, `Clean Dark`, `Light`) persisted in `localStorage`.
- **Protected Admin Dashboard (`/admin`)**:
  - JWT `httpOnly` cookie auth + `bcryptjs`.
  - Edit the 3 curated projects, manage Skills, Certificates (`certificateUrl`, `credentialId`), Contact Messages, and toggle the Hero status pill.

## Project & Certificate Images

- **Project Screenshots / Illustrations**: Place local images under `client/public/projects/<slug>/` (`cover.webp` or `cover.svg`, `screen-1.*`, `screen-2.*`) where `<slug>` is `syncboard`, `trip-pulse`, or `disaster-mate`.
- **Attribution (`credits.json`)**: Each project folder includes `credits.json` recording asset type, author, and license.
- **Live Screenshot Capture**: Run `npm run screenshots` (requires Playwright: `npm i -D playwright`) to capture desktop (`1440x900`) and mobile (`390x844`) screenshots of configured live URLs.
- **Certificate Badges**: Place badge thumbnails in `client/public/certs/` (`nptel-cloud.svg`, `oracle-oci.svg`, `lpu-codequest.svg`).

## GitHub Allow-List & Cache

- `server/src/config/github.js` defines `allowedRepos` (`syncboard` → `SyncBoard`, `trip-pulse` → `TripPulse`, `disaster-mate` → `DisasterMate`).
- `githubService.js` caches GitHub API responses in memory for **30 minutes** with stale-while-revalidate fallback to seeded MongoDB data.
- Optional `GITHUB_TOKEN` in `.env` raises the GitHub REST API rate limit from 60 to 5,000 requests/hour (never exposed to the client).

## Quick Start

```bash
npm run install:all
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Admin Panel: `http://localhost:5173/admin` (`admin@juliekumari.dev` / `ChangeMe123!`)

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Runs Express server + Vite dev client concurrently |
| `npm run build` | Builds the production React bundle in `client/dist` |
| `npm run start` | Starts the Express production server |
| `npm run seed` | Seeds the database (`--reset` flag clears & re-seeds) |
| `npm run screenshots` | Captures live project screenshots with Playwright (if installed) |
| `npm run lint` | Runs ESLint on both `client/src` and `server/src` |
| `npm run format` | Formats source files with Prettier |
