# SwissDrive — Offline-First Swiss Driving Theory PWA

An offline-first Progressive Web App (SPA + Workbox Service Worker) inspired by **theorie24.ch**, built to refresh Swiss driving rules (**SVG / VRV / SSV**, including the 2021 motorway & cycling updates) in **English, Italian, and German**.

## Features
- **100% Offline-First PWA**: Zero external CDNs or fonts; Workbox precaches the entire bundle, all SVGs, icons, and manifest automatically so it works offline even across browser restarts and home-screen installs.
- **Trilingual Switcher (EN / IT / DE)**: Instant language switching across all UI, lessons, road signs, interactive scenarios, and quiz questions.
- **10 Swiss Theory Lessons**: Speed Limits & Zones, Right of Way & Priority, Roundabouts, Motorways & 2021 Rules, Trams/Buses/Pedestrians, Stopping/Parking & Blue Zone, Alpine & Tunnels, Safety/Alcohol/Breakdowns, Road Markings/Traffic Lights/Police Signals, and Fog Lights/Accidents/Child Seats/Winter/E-Bikes (2022–2025).
- **77 Swiss SSV Road Signs (Inline SVG)**: Searchable across all 3 languages and SSV codes, filterable across all 6 SSV categories (Warning, Prohibition, Mandatory, Priority, Information, Supplementary Plaques), plus a built-in **Flashcard Drill** mode.
- **10 Offline Swiss Explainer Videos (H.264 MP4, ~7.8 MB total)**: Generated offline-precached 960×540 Swiss driving videos (one per lesson) with synchronized EN/IT/DE subtitles, interactive chapter jumping, and optional offline EN/IT/DE spoken narration (`speechSynthesis`).
- **First-Person 3D Swiss Driving Simulator (Three.js)**: Sit in the driver's cockpit with a live rotating steering wheel, speedometer, turn signals (`Q`/`E`), low beams (`L`), rear fog light (`F`), hazards (`H`), horn (`Space`), and keyboard + touch/mouse pedals. Practice any single Swiss scenario or take the continuous 4.5 km **Swiss Grand Tour** across all **15 scenarios** with live Pass/Fail toast notifications and a persistent Passed/Failed/Remaining checklist side panel.
- **8 Interactive Animated Traffic Scenarios**: Step-by-step SVG animations (Rechtsvortritt, Roundabout, Tram Priority, Zipper Merge, Emergency Corridor, Alpine PostAuto, Double Lines/Sperrfläche/Shark Teeth, and Traffic Lights/Green Arrow/Police Signals).
- **Quiz Engine (80 Questions) & Official Swiss `asa` Exam Simulator**:
  - Full 50-question (45 min, ≤ 15 error pts / 90% pass) & Quick 20-question (18 min) mock exams
  - Single-choice and Swiss multi-choice questions with SVG signs & legal explanations
  - Topic Practice, Mistake Trainer, Bookmarks, and Local Progress/Streak tracking

## Commands
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check & build offline-ready PWA to dist/
npm run preview  # Serve production PWA locally (http://127.0.0.1:4173)
```

## Deploying as an Installable PWA
Deploy the `dist/` folder to any static HTTPS host (Cloudflare Pages, Netlify, Vercel, GitHub Pages). Once visited once over HTTPS, browsers offer **"Install App"** (Android/Desktop Chrome/Edge) or **"Add to Home Screen"** (iOS Safari) and run 100% offline.
