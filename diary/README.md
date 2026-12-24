# The Family Field Books

**Volume I — Kerala by road, 2026** · **Volume II — The Nilgiri Notebook, 2027** · **Volume III — waiting**

![The Family Field Books shelf](preview.jpg)

The shelf lives at **`/diary/`**. Each volume is its own self-contained little
app with its own palette, type, data and offline cache.

| Volume | Trip | Where |
| --- | --- | --- |
| I | Kerala by road · 24 Oct–1 Nov 2026 · 9 days | the app at the site root — [`../`](../) |
| II | The Nilgiri Notebook · 30 Jan–21 Feb 2027 · 23 days | [`ooty/`](ooty/) |
| III | The next road | still a blank cover, kept here |

The root Kerala app is deliberately unchanged in its UI, data and app code.
The only shared-site changes are a small guard in the root `sw.js` (bumped
`kerala-v31`), matching no-cache entries in `_headers`, and the new section
in the root README. Requests under `/diary/` are ignored by the Kerala worker,
and its cache cleanup only deletes `kerala-` caches. That keeps the three
books' offline copies from overwriting each other.

---

## Volume II — The Nilgiri Notebook

![The Nilgiri Notebook — the Pykara day](ooty/preview.jpg)

A 23-day family diary and plan for a slow loop through the Nilgiri hills:
**Saturday 30 January to Sunday 21 February 2027** (22 nights, the third Sunday
return being taken as 21 February; the whole range is counted as 23 days).

- **Ooty** — 7 nights, 31 Jan–7 Feb
- **Coonoor** — 6 nights, 7–13 Feb
- **Kotagiri** — 5 nights, 13–18 Feb
- **Masinagudi** — 2 nights, 18–20 Feb
- **Salem** — 1 night each way, 30 Jan and 20 Feb
- **Home** — Potheri, 21 Feb

The plan is a planning estimate, not a set of bookings. Opening hours and fares
were checked in **December 2026**; confirm again before you go.

### The four tabs

- **Today** — one editorial page per day: a photograph, the title, the drive,
  the night's base, the plan as a timeline, small field notes, and a next-stop
  card with directions. Tap any stop for its full sheet. Every stop can be
  marked done or skipped.
- **Route** — a hand-drawn schematic map, the chapter list, an elevation profile
  from 40 m to 2,240 m, and all 23 days as a day-by-day ledger. It also has the
  road notes and the four-of-us family photographs.
- **Diary** — one blank page per day, 23 of them. Writing is saved on this phone
  (`localStorage`), never uploaded. Filter by chapter, or open **Read the written
  pages** for a clean reading view of everything filled in so far.
- **Money** — rough total ₹2,24,400 for the four of us, where the nights fall,
  the shortlist for each base, and the 26 Before-we-go ticks.

There is a day/night appearance switch in the masthead. It starts from the
phone's preference and remembers a choice in `localStorage["ooty-theme"]`. In
the dark theme the notebook turns blue-green-black; the light theme is a pale,
misty field-paper green. The type is Newsreader for the titles, IBM Plex Sans
for the prose and IBM Plex Mono for the labels. The photos are real Nilgiri
photographs, colour-graded to match the book.

### Using it day to day

```
https://abdul-alim.github.io/diary/ooty/
https://abdul-alim.github.io/diary/
```

Install the **Ooty notebook** from Safari → Share → Add to Home Screen for the
trip. It has its own name, icon and standalone window ("The Nilgiri Notebook").
The **Field Books** shelf can be installed separately ("Field Books") — it is a
small library home linking to all volumes.

Useful preview URLs:

```
http://127.0.0.1:8899/diary/ooty/?now=2027-02-04T10:00   # a mid-trip day
http://127.0.0.1:8899/diary/ooty/?day=11&tab=today        # directly to day 11
http://127.0.0.1:8899/diary/ooty/?tab=diary               # the diary
http://127.0.0.1:8899/diary/ooty/?tab=money               # the budget
http://127.0.0.1:8899/diary/                           # the family shelf
```

### What is kept on the phone

| Key | What it holds |
| --- | --- |
| `ooty-trip-2027-app` | `{[done], skip, entries, prep}` for this notebook's stops, diary pages and prep ticks |
| `ooty-theme` | `light` or `dark` |

Ticks, diary text and appearance are per-device. Nothing is sent anywhere. The
notebook is marked `noindex, nofollow`; it is a private family book.

### Files

| File | Purpose |
| --- | --- |
| `diary/index.html` | The family shelf |
| `diary/shelf.css` | Shelf theme: deep plum, brass and book covers |
| `diary/shelf.js` | Registers the shelf worker and updates older site workers |
| `diary/manifest.webmanifest` | Shelf PWA: "The Family Field Books" |
| `diary/sw.js` | Shelf worker, cache `fieldbooks-v1`; ignores `ooty/` |
| `diary/icons/` | Shelf home-screen icons (three books on a shelf) |
| `diary/ooty/index.html` | The Nilgiri Notebook shell, theme script, navigation, dialogs |
| `diary/ooty/data.js` | **All content and all planning data** — days, stops, photos, bases, money, prep lists |
| `diary/ooty/ooty.css` | Notebook theme and layout |
| `diary/ooty/app.js` | Renderer, state, diary, sheets, map and chart drawing |
| `diary/ooty/sw.js` | Notebook worker, cache `nilgiri-v2`; only deletes `nilgiri-` caches |
| `diary/ooty/manifest.webmanifest` | "The Nilgiri Notebook" PWA with Today/Route/Diary/Money shortcuts |
| `diary/ooty/assets/fonts/` | Newsreader (upright + italic), IBM Plex Sans, IBM Plex Mono; OFL licence files |
| `diary/ooty/assets/plates/` | 17 graded 1200-ish px photographs |
| `diary/ooty/assets/thumbs/` | Small copies for quick lists |
| `diary/ooty/icons/` | N home-screen icon in light/cream on the dark green field |
| `diary/README.md` | This guide |

### Data notes

- 23 days, 22 nights. Driving total **1,621 km** (local running miles; fuel is
  budgeted for 1,650 km).
- 6 chapters: I Up the ghat (days 1–2), II The high country (3–8), III The tea
  side (9–14), IV The quiet ridge (15–19), V The foothills (20–21), VI The road
  home (22–23).
- Five bases: Salem, Ooty, Coonoor, Kotagiri, Masinagudi. Shortlists are
  unbooked options, not reservations. The Ooty room request is for a heater,
  24-hour hot water, parking and a family room.
- Budget: Stays ₹1,36,500 · Fuel ₹15,000 · Tolls & parking ₹3,500 · Food ₹41,400
  · Entries, boats & train ₹16,000 · Buffer ₹12,000 · **Total ₹2,24,400**.
- Key plan facts to re-check before travel: the Nilgiri Mountain Railway
  Coonoor–Ooty timetable and specials; the Avalanche forest checkpost safari
  (private cars normally stop at the gate; use the Forest Department jeeps /
  eco bus); Mudumalai safari tickets are same-day at the gate; Pykara boating
  had restrictions in late 2026; botanical-garden hours vary by season. Every
  day's field notes carry the relevant caveat.

### Changing it

- All day text, stops, timings, photo credits and budgets live in
  `diary/ooty/data.js`. Day objects have: `n, date, ch, title, km, drive, base,
  photo, sub, timeline[(time,name,text,q,tag,tip)], notes[], rain, prompt`.
  Photos are looked up by key.
- After changing anything in `diary/ooty/`, bump `CACHE` in
  `diary/ooty/sw.js` from `nilgiri-v2` to the next number. Do the same for
  `fieldbooks-v1` in `diary/sw.js` after changing the shelf.
- Add photos at 1200-ish px to `assets/plates/NAME.jpg` and a small copy to
  `assets/thumbs/NAME.jpg`; then add both to the notebook `CORE` list. Credit
  must go in `data.js` and in the app's **Photographs & credits** sheet.
- Do not change the root Kerala app's data keys. Its worker is only allowed the
  `/diary/` guard added for this shelf.
- Service workers need http(s); use the local server below, not `file://`.

### Local preview

```bash
cd kerala-trip-app
python3 -m http.server 8899 --bind 127.0.0.1
# http://127.0.0.1:8899/diary/
# http://127.0.0.1:8899/diary/ooty/
```

### Adding Volume III later

Make a new folder next to `ooty/` with its own `index.html`, `sw.js` (scoped to
that folder, deleting only its own cache prefix) and visual theme. Add a cover
and link to the shelf page. Keep the shelf's own worker and cache untouched;
adding an entry is just HTML, a photo, and an entry in the shelf worker's CORE
list.

---

## Photograph credits — The Nilgiri Notebook

The plate images are cropped and colour-graded for the notebook. Full
attribution and licence links are also in the app under **Photographs & credits**.
Images are used under CC0 or CC BY-SA; CC BY-SA images remain available under the
same licence.

| In the notebook | Photographer | Licence | Source |
| --- | --- | --- | --- |
| The little blue train, Ketti | A.M. Hurrell | CC BY-SA 3.0 | [NMR train at Ketti](https://commons.wikimedia.org/wiki/File:NMR_train_at_Ketti_05-02-26_75.jpeg) |
| Ooty from above | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/97682f71a1/) |
| Needle Rock | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/5646844a46/) |
| Pykara falls | Balu B | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/450658d415/) |
| Tea, Ooty | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/721683fc3f/) |
| Rhododendron in the mist | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/362684fc08/) |
| Asiatic lilies, Botanical Garden | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/98768480c9/) |
| The lily pond | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/9336849023/) |
| Rain on the leaves | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/575683f607/) |
| Aeonium, Botanical Garden | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/96268410c3/) |
| Ground cover, Ooty | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/804684bba7/) |
| Bidens, Love Dale | Bigul Malayi | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/507653befa/) |
| Kotagiri | Sudarshia | CC BY-SA 4.0 | [Kotagiri Town](https://commons.wikimedia.org/wiki/File:Kotagiri_Town.jpg) |
| A Kotagiri waterfall | navazp | CC0 | [WordPress Photos](https://wordpress.org/photos/photo/89365ba6eb/) |
| Tusker, Mudumalai | Vasant944 | CC BY-SA 4.0 | [A majestic young tusker — Mudumalai](https://commons.wikimedia.org/wiki/File:A_majestic_young_tusker_-_Mudumalai.jpg) |
| The four of us (2 photos) | Family photograph | Personal | — |

The shelf's Kerala cover is the Alleppey houseboat plate from the Kerala app
(Rawpixel, CC0). The Nilgiri cover is the Ketti train photograph above.

Fonts: **Newsreader** (Production Type) and **IBM Plex Sans / IBM Plex Mono**
(IBM) are self-hosted under the SIL Open Font License 1.1; licence files are in
`ooty/assets/fonts/`. **Gloock** is used only for the Kerala cover on the shelf
and is credited in the root `fonts/` folder.
