# The library

Our decks and pages used to come from one recipe: a heading, a few lines of text, and lots of space. It was clean, and it kept looking the same week after week. This folder is the way out. It's a set of components in three families you can mix and match, each with its own personality, so a slide or a page can look like it was made for what it says.

Open **[catalog.html](catalog.html)** in a browser to see every piece on real club content. Then open **[mix.html](mix.html)** to see the December 3 meeting told with all three families at once.

| Family | Feels like | Reach for it when | Docs |
|---|---|---|---|
| **Editorial** (`ed-`) | The club's own magazine. Big type, one italic phrase in green, hairline rules, captions that say something. | You want calm and clear: a cover, contents, a feature, an article, a table. | [editorial/](editorial/README.md) |
| **Studio** (`st-`) | A workbench. Kraft paper, tape, polaroids, index cards, sticky notes, a red pen. | It should feel made by people, together: a recap, a brainstorm, a plan still in progress. | [studio/](studio/README.md) |
| **Poster** (`po-`) | A poster in the hallway. Solid fields of green and sun, giant numbers, diagrams. | The room needs to feel it from the back row: a turn, a count, a timeline, an ask. | [poster/](poster/README.md) |

## Loading it

Load `core.css` first, then whichever families you use. Each family stands alone, so load only what you need.

```html
<link rel="stylesheet" href="library/core.css">
<link rel="stylesheet" href="library/editorial/editorial.css">
<link rel="stylesheet" href="library/studio/studio.css">
<link rel="stylesheet" href="library/poster/poster.css">
```

Fonts are Google Sans and Google Sans Code, the same as the rest of the repo.

## How the sizing works

Every size in the library is written in **frame pixels**: positions and sizes on a 1600 × 900 frame. Behind the scenes, a size is `calc(var(--u) * N)`.

- **On a normal page,** `--u` is `1px`, so N is just pixels.
- **Inside a `.lib-stage`,** `--u` becomes 1/1600 of the stage's width, so a whole composition scales with the screen and never reflows. The same frame works as a slide, a thumbnail and a page hero.

```html
<div class="lib-stage">               <!-- a 16:9 box that scales -->
  <div class="lib-frame ed-ground">   <!-- the ground: fills the stage -->
    <h1 class="lib-at ed-head" style="--x:80; --y:160; --w:900">…</h1>
  </div>
</div>
```

`lib-at` places anything on that 1600 × 900 grid: `--x` and `--y` set where it sits, `--w` and `--h` (optional) set its size. `lib-tilt` with `--tilt: -3` turns it a few degrees. For reading pages that should reflow, use `.lib-band` instead of a stage. It takes the same components at their natural size.

## Mixing, without making a mess

The families were built to sit together: they share one palette, the same two fonts, and the same units. A few habits keep a mixed frame looking intentional instead of busy.

1. **One family sets the ground.** The background and the main headline come from one family. Pieces from the others visit. In [mix.html](mix.html), the note under each frame says which is which.
2. **One loud thing per frame.** A giant number, a polaroid, a full sun field: pick one. Studio pieces count double, since tape and tilt are loud on their own.
3. **Visitors keep their own look.** A sticky note on a poster field should still look like a sticky note. Don't restyle a visiting piece to match the ground. Its contrast is the point.
4. **The italic phrase and the red pen are one each.** One italic green phrase per headline (editorial). One red-pen note per frame (studio). Used twice, they stop meaning "look here."
5. **Real content only.** A chart shows numbers we can source. A timeline shows real dates. A photo shows our people or events, with credit.

## What still holds, whatever the family

These lines come from the brand rules and the club's agreements with Google. The library doesn't change them.

- **The independence sentence** goes on any frame or page that carries the chapter logo, word for word, never animated and never hidden: *GDG on Campus Riverside City College is an independent group; our activities and the opinions expressed here should in no way be linked to Google, the corporation.* `core.css` styles it as `.lib-notice`.
- **No arrangement of Google's four colors as a composition,** and no Google product chrome. The palette is the club green family plus sun yellow. A red marker is for annotations only.
- **Google Sans and Google Sans Code only.**
- **Readable from the back row.** On a slide, body text stays at 20 frame pixels or more, and contrast meets WCAG AA. Grain and tilt are decoration. Never put text you need to read under them.
- **Reduced motion is respected.** `core.css` turns off animation for anyone who asks their system for less.
- **Nothing private.** This repo is public, so no member names, faces without consent, emails or form responses, on any frame.

## What this changes

Sam decided on 2026-12-03 that the library is how decks and pages are built going forward ([decision log](../docs/01-governance/decision-log.md)). It deliberately loosens three older rules: the closed set of slide archetypes, "no boxes, rules or bands," and the bans on texture and dark slides. It also lets sun yellow fill up to half a frame, where the old rule wanted green on 70% of the colored area; green still leads, and yellow still sits only under dark text. The [design system docs](../docs/04-brand/design-system/README.md) are being rewritten to match. Until that lands, where they disagree with this folder, this folder wins for anything built from it.

Wiring the library into `deck-kit/` (so a deck slide can be a library frame and still pass `check.mjs`) is the next step. It's tracked in [docs/status.md](../docs/status.md).
