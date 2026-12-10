# Dashrath & Avani — wedding invitation

Static site (plain HTML/CSS/JS, no build step). Ready for Vercel.

## Deploy on Vercel
1. Push this folder to a Git repo (or run `vercel` inside it with the Vercel CLI).
2. Framework preset: **Other**. Build command: *(none)*. Output directory: *(leave empty / root)*.
3. After you know the final URL, replace `https://dashrath-avani.vercel.app` in `index.html`
   (canonical, `og:url`, `og:image`, `twitter:image`) with your real domain — search for `dashrath-avani.vercel.app`.
   WhatsApp/Facebook previews need absolute URLs, so this matters.

## Things still to fill in
| What | Where |
|---|---|
| RSVP Google Apps Script URL | `RSVP_ENDPOINT` in `index.html` — see `GOOGLE_SHEET_SETUP.md` |
| RSVP notification email | `NOTIFY_EMAIL` in `google-apps-script/Code.gs` |
| Sangeet date / time / Google Maps link | `EVENT_CONFIG.sangeet` in `index.html` — they stay hidden until filled |
| Wedding ceremony video (optional) | add e.g. `wedding.mp4` and swap the `<img class="event-photo">` in `#chapter-wedding` for a `<video class="event-video" src="wedding.mp4" muted loop playsinline>` |

## Files
- `intro.mp4` — opening video (plays once per browser session; skip button appears after 2 s)
- `sangeet.mp4` — Sangeet Night card video
- `music.webm` — background music (carried over from the reference site — replace with music you have rights to use)
- `hero-bg.jpg`, `couple-bg.jpg`, `footer-bg.jpg`, `gallery/` — couple photographs
- `og-image.jpg` — 1200 × 630 link-preview image
- `favicon.svg` — D & A monogram
