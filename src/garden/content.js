/* ============================================================
   content.js: the only file you edit to change the site.

   HOW TO ADD YOUR WORK
   1. Photos:      put files in  assets/photos/   (e.g. 01.jpg)
   2. Screenshots: put files in  assets/shots/    (e.g. 01.png)
   3. List them below. Anything you leave out shows
      generated placeholder art, so the site never looks broken.
   ============================================================ */

window.SITE = {

  owner: {
    name: "Sage Evergarden",
    initials: "SE",
    handle: "sage",                        /* ← your handle, no @ */
    role: "Photographer · Poet · Web Designer",
    place: "Minneapolis",                    /* ← your city */
    email: "sage31evergarden@gmail.com",              /* ← your email */
    blurb: "I take photographs, write poems, and build websites that feel like something.",
    aka: "also: locksmith · security engineer · resident of dinkytown",
    availability: "Open for 2 site builds this season",
    updated: "2026-12-30",               /* ← bump this when you edit */

    /* quoted on the constellation card (from sagerosabell.com) */
    epigraph: "\u201ctraced in a wet sand her name in perfect cursive. a love letter to the crescent moon.\u201d",
    epigraphBy: "pig destroyer, hyperviolet · found on sagerosabell.com",

    /* the little "currently" box in the hero */
    now: {
      mood: "feral but polite",
      listening: "the same song 41 times",
      reading: "don quixote again",
      drinking: "protein slop",
    },
  },

  /* little pixel badges under the hero, edit freely */
  blinkies: [
    "girlblogger",
    "web design 4 ever",
    "☾ night owl ☽",
    "made in VScode",
    "✧ hand coded ✧",
    "no ai slop",
    "photography ♡ poetry",
  ],

  /* ---- THE WEB ----------------------------------------------------
     Your other places on the internet, plotted on the constellation.
     x / y are percentages of the map (0-100): x = left→right, y = top→bottom.
     Keep nodes away from the middle (50 / 50); that's the lens.
     ---------------------------------------------------------------- */
  web: [
    { name: "sagerosabell.neocities.org", url: "https://sagerosabell.neocities.org", tag: "oldest & fondest",   x: 24, y: 21 },
    { name: "sagerosabell.com",           url: "https://sagerosabell.com",           tag: "the master site",     x: 76, y: 21 },
    { name: "sageevergarden.com",         url: "https://sageevergarden.com",         tag: "portfolio & portal",  x: 16, y: 63 },
    { name: "littlekeylocksmith.com",     url: "https://littlekeylocksmith.com",     tag: "dinkytown locksmith", x: 84, y: 63 },
    { name: "chevaliersecurity.org",      url: "https://chevaliersecurity.org",      tag: "security practice",   x: 50, y: 88 },
  ],

  /* ---- PHOTOGRAPHY ---------------------------------------- */
  photos: [
    /* THE WALL, hung so each column reads top to bottom:
       day → dusk → night → the edits (the dream at the bottom of every column).
       CSS columns fill top-down, so the order here is the visual composition:
       with 4 columns, items 1-5 are column one, 6-10 column two, and so on.

       fields:  src    full size, opens in the lightbox (1600px, assets/photos/)
                thumb  small copy the grid loads (assets/photos/small/)
                ratio  height ÷ width, from the real file, so nothing squashes
                group  "photos" or "edits", drives the filter chips
    */

    /* ---- column 1 ------------------------------------------------------ */
    { group: "photos", ratio: 0.74, src: "assets/photos/01.jpg", thumb: "assets/photos/small/01.jpg",
      title: "blanket flowers", caption: "gaillardia, top-down" },
    { group: "photos", ratio: 0.56, src: "assets/photos/15.jpg", thumb: "assets/photos/small/15.jpg",
      title: "traffic lights, dusk", caption: "gantry against the mountains" },
    { group: "photos", ratio: 0.56, src: "assets/photos/13.jpg", thumb: "assets/photos/small/13.jpg",
      title: "low clouds", caption: "teal, after dark" },
    { group: "edits",  ratio: 0.50, src: "assets/photos/07.jpg", thumb: "assets/photos/small/07.jpg",
      title: "the moon, softened", caption: "edit: the same frame as 03, drowned in bloom" },
    { group: "edits",  ratio: 0.65, src: "assets/photos/16.jpg", thumb: "assets/photos/small/16.jpg",
      title: "little sisters go to heaven", caption: "edit · ffxiv, purple" },

    /* ---- column 2 ------------------------------------------------------ */
    { group: "photos", ratio: 0.75, src: "assets/photos/02.jpg", thumb: "assets/photos/small/02.jpg",
      title: "blossom canopy", caption: "shot from above" },
    { group: "photos", ratio: 0.56, src: "assets/photos/09.jpg", thumb: "assets/photos/small/09.jpg",
      title: "sunset over the roofs", caption: "pink for about four minutes" },
    { group: "photos", ratio: 0.56, src: "assets/photos/03.jpg", thumb: "assets/photos/small/03.jpg",
      title: "moon through clouds", caption: "bare branches in frame" },
    { group: "edits",  ratio: 0.56, src: "assets/photos/11.jpg", thumb: "assets/photos/small/11.jpg",
      title: "goodbye", caption: "edit · ffxiv, post stormblood" },
    { group: "edits",  ratio: 0.53, src: "assets/photos/19.jpg", thumb: "assets/photos/small/19.jpg",
      title: "in the trees", caption: "edit · double exposure" },

    /* ---- column 3 ------------------------------------------------------ */
    { group: "photos", ratio: 0.75, src: "assets/photos/10.jpg", thumb: "assets/photos/small/10.jpg",
      title: "the whole sky", caption: "lavender, above the housetops" },
    { group: "photos", ratio: 0.50, src: "assets/photos/08.jpg", thumb: "assets/photos/small/08.jpg",
      title: "snow, lavender", caption: "the whole street graded pink" },
    { group: "photos", ratio: 0.59, src: "assets/photos/12.jpg", thumb: "assets/photos/small/12.jpg",
      title: "moon and spire", caption: "night" },
    { group: "edits",  ratio: 0.56, src: "assets/photos/18.jpg", thumb: "assets/photos/small/18.jpg",
      title: "forever", caption: "edit · night at gridania housing" },
    { group: "edits",  ratio: 0.52, src: "assets/photos/21.jpg", thumb: "assets/photos/small/21.jpg",
      title: "the woods", caption: "edit · green dither" },

    /* ---- column 4 ------------------------------------------------------ */
    { group: "photos", ratio: 0.56, src: "assets/photos/04.jpg", thumb: "assets/photos/small/04.jpg",
      title: "bare tree, blue hour", caption: "dusk" },
    { group: "photos", ratio: 0.57, src: "assets/photos/05.jpg", thumb: "assets/photos/small/05.jpg",
      title: "one window lit", caption: "city lights beyond" },
    { group: "photos", ratio: 0.56, src: "assets/photos/06.jpg", thumb: "assets/photos/small/06.jpg",
      title: "autumn, after dark", caption: "leaves catching whatever light there is" },
    { group: "photos", ratio: 0.56, src: "assets/photos/14.jpg", thumb: "assets/photos/small/14.jpg",
      title: "the same moon", caption: "clouds drifting over the spire" },
    { group: "edits",  ratio: 0.56, src: "assets/photos/20.jpg", thumb: "assets/photos/small/20.jpg",
      title: "happy birthday, painted over", caption: "edit · two characters, white paint" },
  ],

  /* ---- SCREENSHOTS: the fragments section is switched off for now.
     Anything listed here is ignored until that section comes back. ---- */
  shots: [],

  /* ---- WRITING (POETRY): the poems section is switched off for now.
     This list is kept as-is and is ignored until the section comes back. ---- */
  poems: [
    {
      title: "First poem goes here",
      date: "2026",
      lines: [
        "Replace these lines in content.js",
        "with the first stanza of something you wrote,",
        "then the second stanza,",
        "and let the layout breathe around it."
      ]
    },
    {
      title: "Second poem",
      date: "2026",
      lines: [
        "Each poem gets a title, a date,",
        "and an array of lines.",
        "",
        "Use an empty string for a stanza break."
      ]
    },
    {
      title: "Third poem",
      date: "2026",
      lines: [
        "Three is enough to show the reader",
        "what the page can do.",
        "",
        "Then keep going."
      ]
    }
  ],

  /* ---- WHAT YOU SELL (services) --------------------------- */
  services: [
    {
      name: "The Launch",
      price: "$895",
      was: "$1,500",
      note: "founding rate · first three builds",
      tag: "one-page site",
      time: "2 weeks",
      items: [
        "Single-page site, mobile-first",
        "Up to 5 sections, custom layout",
        "Contact form and basic SEO",
        "Two rounds of revisions",
        "Handed over as code you own"
      ]
    },
    {
      name: "The Studio",
      price: "$2,200",
      was: "$3,500",
      note: "founding rate · first three builds",
      tag: "full site",
      time: "4 weeks",
      featured: true,
      items: [
        "Up to 6 pages, designed from scratch",
        "Photography and writing layouts",
        "Gallery with lightbox",
        "Analytics and speed pass",
        "Accessibility and security basics",
        "One month of post-launch care"
      ]
    },
    {
      name: "The Care Plan",
      price: "$99/mo",
      was: "$120/mo",
      note: "founding clients · first twelve months",
      tag: "retainer",
      time: "ongoing",
      items: [
        "Updates and backups",
        "Uptime and security checks",
        "Up to 1 hour of edits a month",
        "Priority on new work",
        "This is the recurring one"
      ]
    }
  ],

  /* ---- CONTACT FORM (guestbook) ---------------------------- */
  contact: {
    /* paste a web3forms access key here (free at web3forms.com, they email it to you)
       and the "send it" button posts the message straight to your inbox. while it is
       empty, the button opens the visitor's mail app with the message written to
       owner.email (and offers a gmail link if nothing opens). */
    web3formsKey: ""
  }
};
