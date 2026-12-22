# 🪔 Wedding Invite — Interactive Hindi Wedding Invitation

A mobile-first, animated digital wedding invitation in Hindi (Devanagari), with a temple-door entrance, an envelope that opens into a full-screen invitation card, a multi-event schedule carousel, venue map and background music.

No build step. No framework. It uses vanilla JavaScript ES modules for GitHub Pages compatibility.

## Project structure

```text
index.html            # Page markup. Contains no wedding text; elements are filled by main.js
css/
  style.css
  typography.css
  responsive.css
js/
  wedding-data.js     # The single source of truth for all wedding content
  main.js             # Reads wedding-data.js and renders the page
scripts/
  check-sync.mjs      # Verifies index.html and wedding-data.js agree
assets/
  images/  videos/  audio/  icons/
```

Load order: `index.html` loads `js/main.js`, which imports `js/wedding-data.js`.

## Edit wedding details

For names, dates, family details, events, venues, media, labels, RSVP settings and social metadata, edit `js/wedding-data.js`. Every visible string on the page is rendered from that file. Do not copy wedding text into `index.html`, CSS or `main.js`.

The only exception is the social-sharing tags in the `<head>` of `index.html` (see [Things that live outside the config](#things-that-live-outside-the-config)).

After every edit, run:

```bash
node scripts/check-sync.mjs
```

It fails if the `<head>` tags differ from `wedding-data.js`, if text is hardcoded in `index.html`, if `main.js` writes to an element that does not exist, or if a referenced asset file is missing.

The site runs directly on GitHub Pages. A build tool or backend is not required.

---

## ✨ Features

- **Temple door entrance**: tap the door to open it; background music starts on that first tap (browsers require a user gesture for audio).
- **Real envelope animation**: the seal lifts, the flap unfolds, the card slides out and is pulled toward the viewer until it fills the screen. Scrolling back to the top slides it back into the envelope.
- **Locked scrolling**: guests can't scroll past the first screen until they open the invitation.
- **Intro screen**: couple photo, names, date and city, with falling marigold and rose petals.
- **Event carousel**: Haldi, Mehandi, Wedding, or any events you add. Swipe, scroll, use arrow keys, dots or buttons. Each card has an **Add to Calendar** (Google Calendar) button.
- **Venue section**: embedded Google Map and a **Get Directions** button.
- **Background music**: two tracks that cross-fade as the guest moves between sections.
- **Hero video**: separate desktop and mobile clips.
- **Clear navigation hints** at every step (tap to open, swipe, scroll down).
- **Rich link previews** for WhatsApp, Facebook, Telegram, X and LinkedIn (Open Graph and Twitter Card tags).
- **Accessible**: respects `prefers-reduced-motion`, keyboard-operable door and carousel.
- **Hindi typography handled properly**: no letter-spacing on Devanagari, which would otherwise break conjuncts and matras.

---

## 🚀 Quick start

1. **Clone** this repo.
   ```bash
   git clone https://github.com/Neo31415/sumit.git
   cd sumit
   ```
2. **Edit** `js/wedding-data.js`.
3. **Replace the media files** in `assets/` with your own.
4. **Preview locally** with a web server. Do not open `index.html` directly: browsers block ES module imports from `file://`.
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
5. **Check** that everything is in sync: `node scripts/check-sync.mjs`.
6. **Deploy** (see [Deployment](#-deployment)).

Browsers and GitHub Pages cache JS and CSS. When you change them, bump the `?v=` number on the `main.js` script tag and the `wedding-data.js` import in `js/main.js`, and on the CSS links in `index.html`, so guests get the new version.

---

## ⚙️ Customising

All content lives in `js/wedding-data.js`, an ES module that exports `weddingData`. Main sections:

| Section | What it controls |
|---|---|
| `couple` | Names, monogram on the wax seal, short couple line, intro photo and its alt text. |
| `hosts` | Blessing lines, invitation note, Ganesha blessing, opening tagline, welcome message (shown as two lines, split at the first comma), venue welcome and entrance text. |
| `family` | Heading plus the groom's and bride's family labels, parents and addresses. |
| `event` | Main title, `dateDisplay`, `dateISO` (drives the calendar grid), `cityLine` and `calendarLabel`. |
| `venue` | Name, address, `mapQuery`, `mapLink`, optional `mapEmbedUrl` and `parkingNote`. |
| `schedule.events[]` | One carousel card per entry: `title`, `titleEnglish` (venue name), `address` (optional), `dateDisplay`, `dateISO`, `timeDisplay`, `mapLink`. |
| `media` | Hero videos, palace video and poster, two music tracks, `ogImage`. Leave a value empty to skip it. |
| `labels` | Section headings, button captions and hints such as "Get Directions" and "Add to Calendar". |
| `rsvp` | Button text, share message and title, and optional contact name, phone and email (shown only when filled). |
| `footer` | Closing blessing. |
| `social` | Title, description, URL, image size and alt text for link previews. |

Notes:

- `venue.mapEmbedUrl` is used for the map when it starts with `https://`. Otherwise the map is built from `venue.mapQuery`, or from `name + address`.
- The calendar grid is built from the date part of `event.dateISO`. Keep `dateDisplay` in step with it.
- Each event's **Add to Calendar** button uses its `dateISO` (default duration 3 hours).

### Things that live outside the config

Social crawlers (WhatsApp, Telegram, Facebook) do **not** run JavaScript, so these tags must be written statically in the `<head>` of `index.html`. `main.js` refreshes them for browsers, and `scripts/check-sync.mjs` fails if they drift from `wedding-data.js`:

- `<title>` and `<meta name="description">`
- All `og:*` and `twitter:*` tags (title, description, `og:url`, `og:image`)

Use an absolute URL for `og:image` and keep the image at **1200×630**. After changing it, refresh WhatsApp's cache with a new `?v=2` query on the link, or use the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

### Colours and fonts

Colours are defined in the Tailwind config at the top of the file:

```js
colors: {
  maroon:   { deep: '#3A0B12', DEFAULT: '#7A1E2B', light: '#9C2C3A' },
  marigold: { DEFAULT: '#E8961F', light: '#F4B94D' },
  brass:    { DEFAULT: '#C9A34E', light: '#F0D896', dark: '#8A6420' },
  cream: '#F6EEDD',
  ink: '#2A1810'
}
```

Fonts: **Yatra One** (headings), **Mukta** (body), **Cormorant Garamond** (italic accents), loaded from Google Fonts.

### Animation timing

The envelope sequence is controlled by the `later(...)` timers in the *"ENVELOPE ↔ LETTER"* section of the script. The card grow/shrink speed (`.9s`) is set in the `#letterCard.anim` CSS rule.

---

## 🌐 Deployment

### GitHub Pages (free)

1. Push the repo to GitHub.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. Your site appears at `https://<username>.github.io/<repo>/`.
5. Update `og:url` and `og:image` in `index.html` to match.

### Other hosts

It's a static site, so it also works on Netlify, Vercel, Cloudflare Pages or any web server. Just upload the files.

---

## 🔒 Privacy: read before publishing your own

This repo is open source, which means **everything you commit is public**, including the config block, photos, video and audio.

Before you deploy your own invitation:

- **Don't put private phone numbers or home addresses** in the config or HTML. Share those in your WhatsApp message instead.
- Use only photos you're comfortable sharing publicly.
- Add `<meta name="robots" content="noindex, nofollow">` to `<head>` if you don't want search engines to list your invitation.
- Share the link privately (WhatsApp, SMS), not on public pages.

The names, dates and venue in this repo's demo are those of the original couple. **Replace them with your own** before using the template.

---

## 🎵 Media & licensing notes

- The music files in this repo may be copyrighted by their respective owners. For your own deployment, use music you have the rights to, or royalty-free tracks.
- Browsers block audio until a user interacts, so music starts when the guest taps the door.
- Keep videos small (aim for under 3–4 MB each) so the page loads quickly on mobile data. `.webm` with VP9 compresses well.

---

## 🛠️ Tech stack

- Plain **HTML, CSS and JavaScript** (no build tools)
- **Tailwind CSS** via the Play CDN, for utility classes
- **Google Fonts**: Yatra One, Mukta, Cormorant Garamond
- **Google Maps** embed and **Google Calendar** template links

> The Tailwind Play CDN is great for a single invitation page. For a high-traffic production site, you can compile Tailwind to a static CSS file instead.

## 🌍 Browser support

Works on current versions of Chrome, Edge, Safari (iOS and macOS), Firefox and Samsung Internet. It uses CSS scroll-snap, `IntersectionObserver`, `dvh` units (with a JS fallback), and CSS 3D transforms.

---

## 🧩 How it works (short tour)

| Part | Idea |
|---|---|
| **Data module** | `js/wedding-data.js` is imported by `js/main.js` and rendered into the DOM, so content and code stay separate. |
| **Scroll lock** | Scrolling is disabled on load. It unlocks only when the letter fills the screen, and locks again when the guest returns to the envelope. |
| **Envelope → letter** | The SVG card's on-screen position is measured with `getBoundingClientRect()`. A fixed overlay card starts at exactly that rectangle and animates to full viewport size. |
| **Clean hand-off** | While the letter dissolves, the intro's text is held hidden, then released so it rises in without overlapping. |
| **Navigation hints** | A single scroll hint (also a button) is shown only where scrolling is the correct next action. The carousel section shows its own swipe hint until the last event. |
| **Music** | Two `<audio>` elements cross-fade based on which section is visible. |

---

## 🤝 Contributing

Contributions are welcome, such as new languages, themes, accessibility improvements or bug fixes.

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-change`
3. Commit your changes: `git commit -m "Add my change"`
4. Push: `git push origin feature/my-change`
5. Open a Pull Request

Please keep the project dependency-free and single-file friendly.

---

## 📄 License

Released under the **MIT License**. You're free to use, modify and share this template, including for your own wedding. See the [LICENSE](LICENSE) file for details.

The couple's photos, names, personal details and any music or video in the original demo are **not** covered by the MIT license and must not be reused.

---

## 🙏 Credits

Built by [Suraj Kumar](https://github.com/thesurajdev) for the wedding of Palak and Suraj.

*॥ शुभमस्तु ॥*
