# The Family Field Books

The family travel-diaries shelf — two written volumes and a blank cover for the next road.

**Live at <https://abdul-alim.github.io/>** → the root opens the shelf.

| Volume | Trip | Where |
| --- | --- | --- |
| I | Kerala by road · 24 Oct–1 Nov 2026 · nine days | [`kerala/`](kerala/) |
| II | The Nilgiri Notebook · 30 Dec 2026–3 Jan 2027 · five days | [`diary/ooty/`](diary/ooty/) |
| III | The next road | a blank cover on the shelf |

The shelf itself lives at [`diary/`](diary/) and explains how each book is
built. Each volume has its own palette, type, data and offline cache; Kerala
is unchanged and now sits at [`kerala/`](kerala/). The root page is only a
small gateway that forwards to the shelf.

## The site in one glance

| Path | What it is |
| --- | --- |
| `index.html` | Small root gateway; forwards to `diary/` |
| `diary/` | The Family Field Books shelf (Volume III's empty cover lives here) |
| `diary/ooty/` | Volume II — The Nilgiri Notebook |
| `kerala/` | Volume I — Kerala by road, 2026 |
| `sw.js` | Root gateway worker only; skips `/diary/` and `/kerala/` |
| `_headers` | Netlify caching rules (GitHub Pages ignores this file) |
| `.nojekyll` | GitHub Pages setting |

Full guides: [the shelf and Volume II](diary/README.md) · [Volume I](kerala/README.md).

To preview locally, serve this folder (`python3 -m http.server 8899`) and open
<http://127.0.0.1:8899/> — it forwards to the shelf. The site is private:
the pages are marked `noindex, nofollow`.
