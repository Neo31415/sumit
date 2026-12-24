# 🪔 Wedding Invite — Interactive Hindi Wedding Invitation

A mobile-first, animated digital wedding invitation in Hindi (Devanagari), with a temple-door entrance, an envelope that opens to reveal the invitation, a multi-event schedule carousel, venue map and background music.

No build step. No framework. The whole invitation is one standalone `index.html` (plus a `css/` folder and the `assets/` media), so it also opens by double-clicking the file.

## Project structure

```text
index.html            # The whole invitation: content, markup and behaviour script
css/
  style.css
  typography.css
  responsive.css
assets/
  images/  videos/  audio/  icons/
```

## Edit wedding details

Open `index.html` and edit the text where it appears. There is no separate data file and nothing to keep in sync.

- **Names, dates, blessings, family details, venue, labels and the RSVP button**: plain text in the HTML. Search for the old value and replace it. The page repeats the names and date in several places (intro, envelope card, calendar, footer and the `<head>` tags), so use find-and-replace.
- **Hindi shloka on the first screen**: the `<p id="heroShloka">` element. Put `<br>` between lines.
- **Event cards, Add to Calendar and the RSVP message**: the `EDIT HERE` block at the top of the `<script>` at the bottom of the file (`EVENTS`, `CALENDAR_TITLE_NAMES`, `DEFAULT_LOCATION`, `RSVP_*`, `HINT_*`, `MUTE_LABEL`, `UNMUTE_LABEL`).
- **Calendar grid**: the `data-date="YYYY-MM-DD"` attribute on `<div id="weddingCalendar">`.
- **Photos, videos and music**: the `src`, `poster` and `data-desktop` / `data-mobile` attributes on `#introImage`, `#heroVideo`, `#palaceOpeningVideo`, `#bgMusic` and `#bgMusicSecondary`.
- **Venue map**: the `src` of `#venueMapFrame` and the `href` of the three venue links. The iframe `src` must be an **embed** URL, such as `https://maps.google.com/maps?q=LATITUDE,LONGITUDE&z=17&output=embed`, or the `src` from Google Maps → Share → Embed a map. A normal Google Maps page link copied from the address bar is blocked inside an iframe and shows "www.google.com refused to connect". The three venue links can be normal share links.
- **Link preview (WhatsApp, Telegram, Facebook)**: the `<title>` and `<meta>` tags in `<head>`. Social crawlers do not run JavaScript, so they read only these tags.

**Another invitation (for example a groom-side page):** copy `index.html` to a new file such as `groom.html` and change the content as above. The layout stays identical, but a fix to the layout or script then has to be made in both files.

The site runs directly on GitHub Pages. A build tool or backend is not required.

---

## ✨ Features

- **Temple door entrance**: tap the door to open it; background music starts on that first tap (browsers require a user gesture for audio).
- **Real envelope animation**: the seal lifts, the flap unfolds and the card slides out. A golden glow then covers the screen, the page cuts to the invitation underneath, and the glow lifts while the photo settles and the text rises in. The Ganesh welcome screen is shown only once.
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
2. **Edit** `index.html` (see [Edit wedding details](#edit-wedding-details)).
3. **Replace the media files** in `assets/` with your own.
4. **Preview locally**: open `index.html`, or run a tiny server:
   ```bash
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
   Tailwind and Google Fonts load from the internet, so you need a connection.
5. **Deploy** (see [Deployment](#-deployment)).

Browsers cache CSS. If a CSS change does not show, bump the `?v=` number on the three stylesheet links in `index.html`, or hard-refresh with Ctrl+Shift+R.

---

## ⚙️ Customising

All content is in `index.html`; see [Edit wedding details](#edit-wedding-details). The event list and a few labels are in the `EDIT HERE` block of the script:

| Item | What it controls |
|---|---|
| `EVENTS[]` | One carousel card per entry: `title`, `titleEnglish` (venue name), `address` (optional), `dateDisplay`, `dateISO`, `timeDisplay`, `mapLink`. Add as many as you like. |
| `EVENTS[].dateISO` | Start time with timezone offset, used by **Add to Calendar** (default duration 3 hours). |
| `CALENDAR_TITLE_NAMES` | Names appended to the calendar event title. |
| `DEFAULT_LOCATION` | Calendar location when an event has no venue name or address. |
| `RSVP_TITLE`, `RSVP_MESSAGE`, `RSVP_COPIED_LABEL` | Text shared or copied by the RSVP button. |
| `HINT_*`, `MUTE_LABEL`, `UNMUTE_LABEL` | Hints under the carousel and the music button labels. |

### Things to keep in step

Social crawlers do **not** run JavaScript, so the link preview comes only from these `<head>` tags. Update them whenever the names, date or image change:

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

Fonts, loaded from Google Fonts: **Cormorant Garamond** (headings, names and italic invitation wording), **Cinzel** (the date and city capitals on the first page), **Manrope** (buttons and small labels) and **Noto Serif Devanagari** (Hindi). To change the first page typography, edit the "Page 1 typography" block in `css/style.css`.

### Animation timing

The envelope and transition sequence is controlled by the `later(...)` timers in the *"ENVELOPE"* section of the script (`COVER_MS` and `LIFT_MS` set the glow speed). The glow look is in the `#transitionVeil` CSS rules, and the photo zoom is in `#introImage` / `#intro.pre-reveal`. Visitors with "reduce motion" on skip the glow and see a direct cut.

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
- **Google Fonts**: Cormorant Garamond, Cinzel, Manrope, Noto Serif Devanagari
- **Google Maps** embed and **Google Calendar** template links

> The Tailwind Play CDN is great for a single invitation page. For a high-traffic production site, you can compile Tailwind to a static CSS file instead.

## 🌍 Browser support

Works on current versions of Chrome, Edge, Safari (iOS and macOS), Firefox and Samsung Internet. It uses CSS scroll-snap, `IntersectionObserver`, `dvh` units (with a JS fallback), and CSS 3D transforms.

---

## 🧩 How it works (short tour)

| Part | Idea |
|---|---|
| **Single file** | Content, markup and the behaviour script all live in `index.html`; only CSS and media are separate files. |
| **Scroll lock** | Scrolling is disabled on load. It unlocks once the envelope has opened. |
| **Envelope** | Tapping it lifts the seal, opens the flap and slides the card out. The `#transitionVeil` glow then covers the Ganesh page, the page jumps to the intro and removes the Ganesh page, and the glow lifts. |
| **Intro reveal** | While the glow covers the screen the intro is held hidden (`intro-veiled`) and the photo is slightly zoomed (`pre-reveal`). When the glow lifts, the photo settles and the text and petals rise in. |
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
