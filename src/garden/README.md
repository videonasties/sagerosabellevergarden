# Sage Evergarden — a personal site, hand coded

Photographs taped to the wall, a notebook of poems, a live "Site Lab" of four website
concepts, and a guestbook. Indie-web styling: tiled stars, retro windows, scanlines,
blinkies, visitor counter, sparkle trail, 88×31 buttons.

## Files

```
site/
├─ index.html                 the main site — layout, styles, behaviour
├─ sage-web-index.html        the standalone constellation map ("Other Places")
├─ content.js                 ← you edit this one: name, photos, poems, prices, blinkies, the web
└─ assets/
   ├─ photos/                 your photographs go here
   ├─ shots/                  your screenshots go here
   └─ snippets/
      └─ other-places.html    copy-paste link strip for your OTHER sites (see below)
```

## The ecosystem — five sites, one web

| Site | Tag on the map |
|---|---|
| sagerosabell.neocities.org | oldest & fondest |
| sagerosabell.com | the master site |
| sageevergarden.com | portfolio & portal |
| littlekeylocksmith.com | dinkytown locksmith |
| chevaliersecurity.org | security practice |

They're linked from here in three places:
1. **Section 06, "the web"** — the constellation: five crystal nodes around a lens,
   threads out to each node, gold glints that drift along them, hover to light the thread
   and read the tag in the lens, click to open the site in a new tab.
   Nodes are driven by `SITE.web` in `content.js` (position = `x` / `y` percent, 0–100).
2. **The footer strip** — `♡ my other places ♡` with all five, real links.
3. **The full map page** — `sage-web-index.html`, linked from the constellation card.

**Making it two-way (the other sites link back):** open
`assets/snippets/other-places.html`, copy the whole block, paste it just before `</body>`
on each of the five sites, and delete the `<a>` line for the site you're pasting into.
It's plain HTML+CSS with a `sw-` prefix, so it won't collide with their styles.

### Editing the constellation

```js
web: [
  { name: "sagerosabell.neocities.org", url: "https://sagerosabell.neocities.org", tag: "oldest & fondest", x: 24, y: 21 },
  ...
],
```

`x` = left→right percent, `y` = top→bottom percent. Keep nodes out of the middle
(50 / 50 is the lens). Add a sixth site by adding a line; the threads and chords
redraw themselves. On phones the map becomes a tappable list automatically.

## Adding your work

1. Put image files in `assets/photos/` (e.g. `01.jpg`) and `assets/shots/` (e.g. `01.png`).
   The wall loads **thumbnails** from `assets/photos/small/` (720px) and only pulls the
   full-size file from `assets/photos/` (1600px) when someone opens the lightbox.
   Run photos through any resizer to make both; keep each full file around 100–400 KB.
2. Open `content.js` and add an entry to the matching list:

```js
photos: [
  { group: "photos", ratio: 0.75, src: "assets/photos/01.jpg", thumb: "assets/photos/small/01.jpg",
    title: "cold morning", caption: "35mm, january" },
  { group: "edits",  ratio: 0.56, src: "assets/photos/02.jpg", thumb: "assets/photos/small/02.jpg",
    title: "snowfield", caption: "edit — ffxiv" },
],
```

`ratio` is height ÷ width: `0.75` tall, `1` square, `1.33` wide — take it from the real file
so nothing squashes. `group` is what the filter chips above the wall use (`photos`, `edits`,
or anything new — a new value gets its own chip automatically).

**The order is the composition.** The wall is CSS columns (4 on desktop, 2 on phone) and
columns fill top to bottom, so with 20 items the first five make column one, the next five
column two, and so on. The current wall is hung so each column reads day → dusk → night →
the edits at the bottom, and the total heights of the four columns are balanced
(≈3.0, 2.96, 2.98, 2.82 × column width).
Leave a list empty and it renders generated abstract placeholder art, so the site never
looks broken while you fill it in — those are clickable too, so you can feel the lightbox
before you have real images.

## Things you can tweak in content.js

| Key | What it does |
|---|---|
| `owner.name` / `owner.initials` | name and the pixel monogram in the nav |
| `owner.email` | powers the guestbook form and the direct mail link |
| `owner.blurb` | the sentence under your name (a ♡ is appended automatically) |
| `owner.updated` | "last updated" in the footer — bump it whenever you edit |
| `owner.now` | the `currently.exe` box: mood, listening, reading, drinking |
| `owner.aka` | the small line under your blurb ("locksmith · security engineer · dinkytown") |
| `owner.epigraph` / `epigraphBy` | the quote along the bottom of the constellation card |
| `web` | the five sites on the map: name, url, tag, x / y |
| `blinkies` | the little pixel badges under the hero buttons |
| `photos` / `shots` / `poems` / `services` | your work and your prices |

## Things to know

- **Visitor counter** is honest: it counts *visits from this browser* using localStorage.
  It isn't a global hit counter. If you want a real one later, you'll need a tiny backend
  or a hosted counter service — ask and we can wire one in.
- **Sparkle trail** follows your cursor and switches itself off on touch devices and for
  anyone with "reduce motion" turned on (that's intentional, don't remove it).
- **Webring + 88×31 buttons** in the footer are currently decorative placeholders.
  Real neocities webrings give you an embed snippet — paste it over the `.webring` block
  in `index.html` and it'll work. Your own 88×31 button: change the text on the `.btn88`
  spans in `index.html`.
- **Colours and fonts** all live in `:root` at the top of `index.html` — `--hot` is the pink,
  `--violet`, `--ice`, `--acid` are the accents, and `--serif` / `--sil` / `--vt` / `--hand`
  are the four typefaces.

## Seeing it

Double-click `index.html`. No build step, no server, no dependencies.
Google Fonts loads from the internet; offline it falls back to Georgia / Courier.

## Putting it online (free, ~10 minutes)

- **Netlify Drop** — drag the whole `site/` folder onto https://app.netlify.com/drop
- **Cloudflare Pages** — create a project, upload the folder
- **GitHub Pages** — push to a repo, Settings → Pages → deploy from branch

A domain is ~$10–15/year. Get it live first, the domain second.

## The business notes

This site is the shopfront. The money is in one of two doors:

1. **Client builds** — `services` in `content.js` quotes $1,500 (The Launch), $3,500
   (The Studio) and $120/mo (The Care Plan). The Care Plan is the compounding one: a handful
   of retainers is real, boring, dependable monthly income.
2. **Templates** — the four Site Lab concepts are productisable as-is, $49–149 each as plain
   HTML/CSS. The Lab doubles as the catalogue.

Your unfair advantage over template shops: you're a security engineer. "Fast, clean,
doesn't get hacked, loads in under a second, and I'll explain why" is a sentence most web
designers can't say.

## Suggested order of work (don't get stuck decorating)

1. Replace `place`, `email`, `now` and the blurb in `content.js`. (5 min)
2. Add 8–12 photographs + a handful of screenshots. (1 session)
3. Paste in 3 real poems, delete the placeholder ones. (15 min)
4. Set your own prices, blinkies, and `updated`. (5 min)
5. Publish to Netlify Drop and get the URL. (15 min)
6. THEN: outreach. The site is done when it's live, not when it's perfect.
