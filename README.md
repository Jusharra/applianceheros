# Appliance Heros — city site generator

Zero-dependency static site generator (same structure as the Curbside Auto repo).
`data/*.json` feed `build.js` and `templates/*.js`, which write `dist/`.

## Add a city
1. Copy a city entry in `data/cities.json` (slug like `savannah-ga`).
2. Set the city's own tracking number: `phoneDisplay` + `phoneTel` (E.164, e.g. `+19125550123`).
3. Set `live: true` to publish the city. Set `categoriesConfirmed: { "water-heater": true }` once a partner is confirmed.
4. Push. Netlify runs `node build.js`. A placeholder phone number or unconfirmed partner prints a warning but does not block publishing.

Preview every city locally (noindex, not for publishing): `node build.js --preview`

## Business name pattern
Each city page, title, schema and footer uses `"{brandName} {City}, {ST}"`, e.g. "Appliance Heros Savannah, GA".
Use the same string as the Google Business Profile name. Override per city with `listingName` in `cities.json`.

## Add a service
Copy an entry in `data/services.json`. Copy, FAQs and form fields live in `data/site.json` — no niche wording is hard-coded in templates.

## Lead webhook (optional)
Set `leadWebhookUrl` in `data/site.json` to a Make webhook; each form submit is also POSTed there as JSON (Netlify Forms still receives it).

## Legacy
The previous single-page React app is in `legacy-react-app/` (also in git history on `main`).
