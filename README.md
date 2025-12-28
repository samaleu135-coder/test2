# Haven Community (Melancholia Patients’ Community)

A simple, static homepage concept for a **melancholia patients’ peer-support community**, inspired by the included `community-home.png` mock.

## What’s in this repo

- `index.html`: landing page content
- `styles.css`: soft, mobile-friendly styling (light/dark)
- `script.js`: tiny interactions (menu, theme toggle, breathing timer, local journal)
- `community-home.png`: provided UI reference image

## Run locally

### Option 1: Open directly

Open `index.html` in your browser.

### Option 2: Serve with a local web server

From the repo root:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

- The “Join” form is a **front-end demo** (it does not send email).
- The “Journal” tool stores text **only in your browser** using `localStorage`.
- This project includes a prominent **safety disclaimer** and avoids medical directives.

