# Project Automation Rules — Furniture Brand Studio

## Mandatory Automatic "What's New" Update Before Every Push / Release
- Whenever you make code updates, add features, improve UI/performance, or fix bugs in this repository, you MUST **automatically** update `src/data/whatsNew.ts` (`LATEST_RELEASE`) **before** committing or pushing to GitHub — NEVER wait for the user to ask or remind you.
- In `src/data/whatsNew.ts`:
  1. Increment `version` (e.g. `2.5` -> `2.6`) and set a fresh unique `releaseId` (e.g. `YYYY-MM-DD-vX.Y`).
  2. Write clear, friendly, concise **Bengali (বাংলা)** release highlights summarizing all user-visible changes included in this update using tags: `'feature'`, `'performance'`, `'ui'`, or `'fix'`.
  3. Keep `highlights` focused (2–5 crisp items) so the first-visit live popup looks clean and scannable.
- The app combines `LATEST_RELEASE.releaseId` with Vite's build-time Git commit hash (`__APP_BUILD_INFO__.commitHash`) in `localStorage`, ensuring every live Vercel deployment automatically displays the What's New popup **once** per user until dismissed via the cross (`X`) button.
