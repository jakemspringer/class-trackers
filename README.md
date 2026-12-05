# class-trackers

A collection of HTML artifacts built from the class syllabus to treat assignment completion as a checklist for the semester.

Live at https://trackers.jakemspringer.com (private, behind Cloudflare Access).

- `public/courses/<slug>.js`: one data file per course (groups, tasks, due dates, points). Edit these to change a tracker. Never rename an item `id`: saved progress is keyed by it.
- `public/tracker.js` + `tracker.css`: the shared renderer and styles for the list and every course page. The list counts tasks straight from the course files, so totals stay correct.
- `public/<slug>-tracker.html`: tiny shells that load a course file and render it.
- `public/sync.js` mirrors each tracker's localStorage progress to the API so it follows you across devices.
- `src/index.js`: Cloudflare Worker. Checks the Access token, serves `public/`, and stores progress in Workers KV (`GET /api/state`, `PUT /api/state/<key>`).
- Deploy: push to `main` (Cloudflare Workers Builds runs `npx wrangler deploy`). Manual: `npm install && npm run deploy`.
- New course: add `public/courses/<slug>.js`, copy a `-tracker.html` shell, and add its script tag to `public/index.html`.
- Root `index.html` and `404.html` only serve the old GitHub Pages URLs: they hand any progress saved there to the new site (in the URL fragment) and redirect.
