# class-trackers

A collection of HTML artifacts built from the class syllabus to treat assignment completion as a checklist for the semester.

Live at https://trackers.jakemspringer.com (private, behind Cloudflare Access).

- `public/`: the tracker pages. `sync.js` mirrors each tracker's localStorage progress to the API so it follows you across devices.
- `src/index.js`: Cloudflare Worker. Checks the Access token, serves `public/`, and stores progress in Workers KV (`GET /api/state`, `PUT /api/state/<key>`).
- Deploy: push to `main` (Cloudflare Workers Builds runs `npx wrangler deploy`). Manual: `npm install && npm run deploy`.
- When a tracker gains or loses items, update its `total` in `public/index.html` (the home page does not read the trackers).
- Root `index.html` and `404.html` only serve the old GitHub Pages URLs: they hand any progress saved there to the new site (in the URL fragment) and redirect.
