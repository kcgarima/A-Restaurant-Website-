# THE FIVE HEART HOTEL

Full-stack restaurant website (modern Nepali/Himalayan cuisine).
React + Vite + Tailwind + Framer Motion on the front, Node + Express + SQLite on the back.

> Work in progress: built phase by phase. Currently: **Phase 1 (setup + design system, "Midnight Ember" dark-first)**.

## Run the client (development)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Change name, colors, and content

Edit `client/src/config/site.js`. Restaurant name, contact details, opening hours,
photos, marquee words, and both dark/light color palettes live there. Dark is the default theme.

## Folder structure

```
client/   React app
server/   Express API (added in Phase 3); uploads/ is git-ignored
.env.example   Copy to .env (never commit .env)
```

(Full README with setup, env variables and deployment is completed in Phase 9.)
