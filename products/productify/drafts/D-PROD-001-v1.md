---
id: D-PROD-001-v1
brief: B-PROD-001
format: none
version: 1
media: video
status: revise
exports: assets/D-PROD-001-v1/
---

# D-PROD-001-v1

Brief: [B-PROD-001](../briefs/B-PROD-001.md) · scene: [D-PROD-001-v1/scene.html](D-PROD-001-v1/scene.html) · caption: [D-PROD-001-v1/caption.txt](D-PROD-001-v1/caption.txt)
Exports (not committed): `assets/D-PROD-001-v1/reel.mp4` (11s, 1080×1920, H.264, no audio), `reel-cover.png` (frame at 2.5s), `reel-sheet.png`.
Rebuild: `node tools/render-reel.mjs products/productify/drafts/D-PROD-001-v1/scene.html assets/D-PROD-001-v1/reel.mp4 --cover 2.5 --sheet`

## Copy

| Beat | On-screen text | Spoken | Visual / shot |
| --- | --- | --- | --- |
| 0:00–3.2 | me in january with 30 finished designs / and none in my shop yet (from 1.6s) | none | Fanned stack of design sheets; "30 designs" pill. |
| 3.2–5.1 | one hoodie setup for the whole folder | none | Hoodie with two more stacked behind; chest design swaps every 0.2s; "30 designs, 1 setup" pill. |
| 5.1–7.0 | review, then sync to Printify | none | Same, swaps continue. |
| 7.0–9.4 | 30 new hoodies in my shop | none | Grid of 9 product cards with names, "Hoodie · 6 colors". |
| 9.4–11.0 | Productify / start yours at the link in bio / useproductify.com | none | End card. |

Caption: `caption.txt` (5 hashtags, not-affiliated line, one CTA plus a "save this" nudge, no em dashes).
Suggested post time: 12–3 PM Pacific (the midday test in the playbook). Bio link: `useproductify.com/?utm_source=instagram&utm_medium=social&utm_campaign=reel-january-folder`.

## Departures from the spec

- **No real product footage.** The playbook prefers imagery from the Productify films; those are on M's Mac and weren't reachable, so everything is illustrated. Artwork, product names and the shop are fictional.
- **Wordmark is typed text** in Inter Display, standing in for the Productify logo.
- **No audio.** Add a trending sound in Instagram.

## Missing material and unresolved claims

- The real Productify logo.
- "Hoodie · 6 colors" on the product cards is part of the fictional setup; drop it if it reads as a claim.

## Review

Reviewed 2026-12-28 at phone width (390 px) with Instagram's top bar, caption area and button rail marked, then against B-PROD-001, the Productify playbook and `used-content.md`.

What works: the promise lands with sound off; line 1 is on screen from frame 0 and line 2 by 1.6s. Every headline is readable at phone size and clear of the top bar and caption area. The end card follows the playbook: products, then wordmark, URL and one signup ask. No time, speed or pricing claims.

1. **0:03.2–0:07.0, both headlines: the seller's voice drops and the reel turns into a product demo.** The opener is first person ("me in january…"), but "one hoodie setup for the whole folder" and "review, then sync to Printify" read like feature copy over an illustrated product walkthrough. That's the type of reel your data says underperforms (demos reached 4–15, seller-moment reels 100–154). Revision: keep the same visuals but rewrite the headlines in first person. 3.2–5.1: `so i dropped the whole folder in`. 5.1–7.0: `picked hoodies once, then synced to Printify`. Remove the "30 designs, 1 setup" pill, which repeats the count a third time.
2. **0:00–0:00.6, the design-sheet stack: the first frame viewers see is a smudge.** The sheets fade in semi-transparent, so five doodles show through each other and overlap (see the 0.3s frame). After that, the sheets behind the top one are blank, so "30 designs" looks like one design. Revision: draw the sheets fully opaque from frame 0 and animate position only, not opacity. Offset each back sheet so a corner of its doodle shows behind the top one (the playbook's "stack with designs peeking behind").
3. **0:07.0–0:09.4, the shop grid: the payoff is too small to read.** At phone width the product names and "Hoodie · 6 colors" are about 9 px, and the third column touches Instagram's like and comment rail. "6 colors" is also a detail nothing in the brief supports. Revision: show 5 larger cards in 2 columns (x 120–880, inside the rail), with product names only, plus a sixth tile reading `+25 more` so the count of 30 still lands. Drop "Hoodie · 6 colors".

Also noted, not blocking:
- Angle overlap: "a folder of designs becomes products" is the third reel on this angle (Nov 19 "POV: your artwork folder became a catalog", 123 reach; Nov 23 "months of doodles just sitting in a folder", 119). The opening is new, and the angle has performed, so this is a deliberate repeat; check it against the two reels still waiting in the dashboard queue before scheduling.
- The structure comes from collected swipes (SW-005, 006, 007, 009) that were never broken down. Run `/dos-breakdown` on them before this becomes a format.

**Cannot be judged from the output:**
- Audio: the reel is silent until a sound is chosen in Instagram.
- Whether the illustrated style fits the brand next to real Productify film footage and the real logo; neither was available.
- How the cover (frame at 2.5s) crops in the profile grid; Instagram's grid crop isn't reproducible here.
- Real performance: only a results record after posting can show it.

## Decision

Waiting on M: revise to v2 with the three changes above, change the list, or post v1 as is.
