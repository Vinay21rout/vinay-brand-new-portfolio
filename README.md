# vinay? — Auto-Syncing Portfolio of Vinay Kumar Rout

A Neo-Retro Pixel Brutalist portfolio for **Vinay Kumar Rout** (`@Vinay21rout`), inspired by the visual craft of `idk.social` — pairing crisp Swiss/editorial spacing (`Inter Tight`), technical metadata (`JetBrains Mono`), and retro pixel display type (`Jersey 10` & `Pixelify Sans`) across high-contrast cream, obsidian ink, cobalt blue, acid lime, and soft lavender chapters.

## Real Auto-Sync Architecture

1. **GitHub (`Vinay21rout`) — 100% Real-Time Automatic**:
   - Synced live via `/api/sync` (Vercel serverless function & Vite dev middleware), with direct GitHub REST API fallback on static hosts (`https://api.github.com/users/Vinay21rout`).
2. **LeetCode (`Vinay21rout`) — 100% Real-Time + Scheduled Automatic**:
   - Because `leetcode.com/graphql` blocks browser CORS, two layers keep it always fresh:
     - **Real-time proxy (`/api/sync`)**: Built into both Vite dev server (`vite.config.ts`) and Vercel (`api/sync.ts`) with CDN caching (`s-maxage=900`). Clicking **Sync Live** / **Refresh LeetCode** fetches live solved counts, streak, active days, skill tags, and recent accepted submissions.
     - **Scheduled GitHub Action (`.github/workflows/sync-profiles.yml`)**: Runs every 6 hours (`cron: '0 */6 * * *'`) and on manual trigger (`workflow_dispatch`), running `node scripts/sync-profiles.mjs` to commit updated telemetry to `public/data/live-profile.json`.
3. **LinkedIn / Experience / Education (`public/data/linkedin-profile.json`)**:
   - LinkedIn blocks unauthenticated automated scraping (`999 Request Denied` / auth walls), so Experience, Education, CGPA, and Achievements are driven by `public/data/linkedin-profile.json` fetched dynamically on load — edit that single JSON file directly on GitHub whenever you update LinkedIn to reflect changes across the portfolio and printable Resume modal with zero code edits.

## Local Development

```bash
npm install
npm run dev
```

To manually refresh the static snapshot right now:

```bash
npm run sync
```

## Production Build

```bash
npm run build
```
