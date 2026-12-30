# Sage Evergarden: a personal site, hand coded

Photographs taped to the wall, a live "Site Lab" of four website concepts, a constellation
of the other sites, and a guestbook. Indie-web styling: tiled stars, retro windows,
scanlines, blinkies, visitor counter, sparkle trail, 88x31 buttons.

*(The poems section is switched off for now; see "Things to know".)*

## Files

```
site/
├─ index.html                 the main site: layout, styles, behaviour
├─ sage-web-index.html        the standalone constellation map ("Other Places")
├─ content.js                 you edit this one: name, photos, poems, prices, blinkies, the web
└─ assets/
   ├─ photos/                 web-size photographs (1600px) + small/ thumbnails (720px)
   ├─ paint1/                 the found painting used as the interlude
   ├─ shots/                  unused while the fragments section is off
   └─ snippets/
      └─ other-places.html    copy-paste link strip for the other sites
```

## The ecosystem: five sites, one web

| Site | Tag on the map |
|---|---|
| sagerosabell.neocities.org | oldest & fondest |
| sagerosabell.com | the master site |
| sageevergarden.com | portfolio & portal |
| littlekeylocksmith.com | dinkytown locksmith |
| chevaliersecurity.org | security practice |

Linked from here in three places: the constellation in section 05 ("the web"), the footer
strip, and the full map page `sage-web-index.html`. To make it two-way, paste
`assets/snippets/other-places.html` before `</body>` on each of the other sites and delete
the line for the site you are pasting into.

### Editing the constellation

```js
web: [
  { name: "sagerosabell.neocities.org", url: "https://sagerosabell.neocities.org", tag: "oldest & fondest", x: 24, y: 21 },
],
```

`x` is left to right percent, `y` is top to bottom percent. Keep nodes away from the middle
(50 / 50 is the lens). Add a sixth site with one line and the threads redraw themselves.
On phones the map becomes a tappable list.

## Adding your work

Photos live in `assets/photos/` (full size, 1600px) and `assets/photos/small/` (thumbnails,
720px). The wall loads the thumbnail; the lightbox pulls the full file. Keep full files
around 100 to 400 KB.

Then add an entry in `content.js`:

```js
photos: [
  { group: "photos", ratio: 0.75, src: "assets/photos/01.jpg", thumb: "assets/photos/small/01.jpg",
    title: "cold morning", caption: "35mm, january" },
  { group: "edits",  ratio: 0.56, src: "assets/photos/02.jpg", thumb: "assets/photos/small/02.jpg",
    title: "snowfield", caption: "edit · ffxiv" },
],
```

`ratio` is height divided by width (0.75 tall, 1 square, 1.33 wide): take it from the real
file so nothing squashes. `group` drives the filter chips above the wall (`photos`, `edits`,
or anything new: a new value gets its own chip).

**The order is the composition.** The wall is CSS columns (4 on desktop, 2 on phone) and
columns fill top to bottom, so with 20 entries the first five are column one, the next five
column two, and so on. The current wall reads day, dusk, night, then the edits at the bottom
of each column, with the four column heights balanced.

Leave a list empty and the wall renders generated abstract placeholder art, so it never
looks broken while you fill it in.

## Things to know

- **Visitor counter** is honest: it counts visits from this browser using localStorage, not
  a global hit counter.
- **Sparkle trail** follows the cursor and switches itself off on touch devices and for
  anyone with "reduce motion" turned on.
- **The painting interlude** is `assets/paint1/`; delete the `.interlude` section in
  `index.html` if you ever want it gone.
- **Fragments** (the screenshots strip) is switched off for now: the section and its styles
  are removed from `index.html`, and `shots` in `content.js` is ignored.
- **Poems** is switched off for now too: the section, its styles and its JS are removed and
  `poems` in `content.js` is ignored. The Verso demo in the Site Lab keeps its sample poem.
- **Colours and fonts** all live in `:root` at the top of `index.html`. `--hot` is the pink,
  `--violet`, `--ice`, `--acid` are the accents, and `--serif`, `--sil`, `--vt`, `--hand`
  are the four typefaces.

## Seeing it

Double-click `index.html`. No build step, no server, no dependencies. Google Fonts loads
from the internet; offline it falls back to Georgia and Courier.

## Where it is published

This folder lives in the sageevergarden.com repo at `src/garden/` and is served at
`https://sageevergarden.com/garden/` via Eleventy passthrough copy. Pushing to `main`
runs the GitHub Actions workflow and publishes it.

## The business notes

The site is the shopfront. The money is in two doors:

1. **Client builds**: `services` in `content.js` quotes the founding rate $895 (The Launch)
   and $2,200 (The Studio) with the list price struck through ($1,500 / $3,500), and $99/mo
   (The Care Plan, list $120). The Care Plan is the compounding one. Founding closes after
   three builds; see `../pricing-notes.md`.
2. **Templates**: the four Site Lab concepts sell as-is, $49 to $149 each.

The unfair advantage: a security engineer who builds sites. "Fast, clean, doesn't get
hacked, loads in under a second, and I'll explain why" is a sentence most web designers
cannot say.
