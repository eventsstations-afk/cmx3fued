# CHRISTMAS FEUD — Production Hosting & Multiplayer Deployment Guide

## Architecture & Security Summary
- **React 19 + Vite + Three.js Frontend (`react-app/`)** built into `react-app/dist/` via `npm run build` and served directly by the Node.js backend.
- **Zero-dependency Node.js 18+ backend (`server/server.js`)** serving the React production build (`react-app/dist/`) and enforcing 4-role RBAC (`admin`, `host`, `player`, `audience`).
- **Authoritative All-Christmas Question Banks (`server/data/`)** and **Administrator-Only PDF Answer Key Generator (`server/pdfGenerator.js`)** reside strictly on the server and are never accessible to Players or Audience screens.
- **Live Fast Money Privacy:** Live Fast Money has zero answer reveals and zero automatic answer matching. Answer keys live exclusively in the Administrator Studio Editor and downloadable Administrator-Only Answer-Key PDFs.
- **Safe Persistence & Migration:** Active rooms, scores, and custom studio banks persist atomically to `server/runtime-data/rooms.json` with automatic v1→v2 schema migration.

## Option 1: One-Click Cloud Hosting (Render)
1. Push `christmasfued/` to GitHub.
2. Create a Blueprint (uses `render.yaml`) or Web Service on [render.com](https://render.com) with Build Command `npm --prefix react-app install && npm run build`, Start Command `node server/server.js`, and Health Check `/api/health`.
3. Open your live HTTPS URL → click **PLAY GAME** → open **ONLINE** to share:
   - **Player Join Link:** `https://your-url/?room=CODE&role=player`
   - **Audience TV Link:** `https://your-url/?room=CODE&role=audience`
   - **Co-Host PIN / Admin PIN:** Available in the Online Room modal & Studio Settings.

## Option 2: Docker / Railway / Fly.io
```bash
docker build -t christmas-feud .
docker run -p 3000:3000 -v cff_data:/app/server/runtime-data christmas-feud
```

## Option 3: Local Party Wi-Fi (Windows / Mac / Linux)
1. Run `node server/server.js` (or double-click `start-christmas-feud.bat` on Windows).
2. Open `http://localhost:3000` on the Host screen.
3. Share `http://<YOUR-LOCAL-IP>:3000/?room=CODE&role=player` with phones/tablets on the same Wi-Fi.
