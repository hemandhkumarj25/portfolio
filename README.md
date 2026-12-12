# Portfolio + Coding Tracker

A personal portfolio (projects, résumé, skills) with a built-in tracker for DSA progress and coding activity.

**Stack:** React 19 · Tailwind CSS 4 · Vite · Node.js (optional sync server) · GitHub Pages / Netlify

## Features

- **Portfolio:** hero/about, skills, filterable project cards, résumé timeline with PDF download, contact. Dark mode included.
- **DSA tracker:**
  - Log problems with title, link, platform, topic, difficulty, date, status (solved / needs revisit) and notes
  - Stats: total solved, current and longest streak, weekly goal, difficulty breakdown, top topics
  - 6-month activity heatmap
  - Search and filter the problem log, toggle status, delete
  - Export and import as JSON (back up your data or move it between browsers)
  - "Load sample data" to preview the dashboard
- **GitHub activity:** public repos, pushes and active days over the last 30 days, recently pushed repos (public GitHub API, cached 30 min).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Make it yours

1. Edit **`src/data/profile.js`**: name, links, GitHub username, skills, projects, experience, education.
2. Put your résumé at **`public/resume.pdf`**.
3. Change the brand colour in `src/index.css` (`--color-brand-*`).

## Where tracker data lives

By default the problem log is saved in your browser's `localStorage`. Data in one browser isn't visible to visitors or on other devices, so use **Export JSON** to back it up.

### Optional: Node sync server

```bash
npm run server                                   # http://localhost:4000/api/problems
# in another terminal (PowerShell):
$env:VITE_API_URL="http://localhost:4000/api"; npm run dev
```

The server has no dependencies and stores data in `server/data.json`. Deploy it anywhere that runs Node (Render, Railway, Fly.io) and build the site with `VITE_API_URL` pointing at it. It has **no authentication**, so anyone who knows the URL can edit your log. Add auth before exposing it publicly, or keep it local.

To show your progress to visitors on a static host without a server: export your JSON, save it as `src/data/problems.json`, and load it in `useProblems.js` as the initial value.

## Deploy

**GitHub Pages:** push to `main` on GitHub, then under *Settings → Pages* set **Source: GitHub Actions**. `.github/workflows/deploy.yml` builds and publishes on each push.

**Netlify:** "Add new site → Import from Git", or drag the `dist/` folder onto the Netlify dashboard. `netlify.toml` already sets the build command and publish directory.

## Project structure

```
src/
  data/profile.js        ← all your content
  components/            ← portfolio sections
  tracker/               ← tracker: hook, stats, heatmap, form, list, GitHub panel
server/index.js          ← optional sync API
```
