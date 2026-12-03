# Studio

The workbench. Kraft paper, torn sheets, tape, polaroids, pinned index cards, sticky notes, and a red pen. It says "people made this, together," which is exactly what a club is. It's also the loudest family on a small scale, so it works best with restraint: one or two pieces that catch the eye, and plenty of bare paper around them.

**Reach for it when** something should feel human and in progress: a recap, a brainstorm, a plan that isn't settled, a "this is us" moment.
**Skip it when** the content is dense or formal (a budget, a policy). Use [Editorial](../editorial/README.md) there.

See every piece in [catalog.html#studio](../catalog.html#studio). Snippets assume a `.lib-stage > .lib-frame` (see the [library README](../README.md)).

## Grounds

| Class | What it is |
|---|---|
| `st-ground` | Kraft brown paper. |
| `st-ground st-ground--grain` | The same, with a fine paper grain over everything. The grain sits on top, so keep body text large. |
| `st-ground st-ground--board` | A dark green pinboard. Cards and notes keep their own dark ink. |

## Paper

```html
<div class="lib-at st-paper" style="--x:90; --y:120; --w:900">…</div>
<div class="st-paper st-paper--torn">…</div>       <!-- ragged top and bottom edges -->
<div class="st-paper st-paper--lined">…</div>      <!-- ruled lines -->
<div class="st-paper st-paper--notebook">…</div>   <!-- ruled, with a red margin line -->
```

Cut-paper shapes go behind everything, for a bit of color:

```html
<div class="st-cut st-cut--green lib-at lib-tilt" style="--x:-60; --y:560; --w:780; --h:420; --tilt:-6"></div>
<div class="st-cut st-cut--sun st-cut--dot lib-at" style="--x:1000; --y:-120; --w:300; --h:300"></div>
<!-- colors: (default mid green) --sun --mint --green; or set --c yourself -->
```

## Type

```html
<h1 class="st-head">What we did, and what we build next.</h1>   <!-- 112 px; --m 88, --s 64 -->
<p class="st-body">Body copy, slightly warm grey.</p>
<p class="st-hand">a note in red pen</p>                          <!-- the marker voice, lowercase -->
<span class="st-hl">highlighted</span>  <span class="st-hl st-hl--mint">in mint</span>
<span class="st-strike">crossed out</span>
```

`st-hand` is the red pen. One per frame, short, lowercase, like someone scribbled it in the margin.

## Stickers, tape, stamps

```html
<span class="st-sticker">This week!</span>                     <!-- sun yellow pill -->
<span class="st-sticker st-sticker--green">…</span>
<span class="st-sticker st-sticker--white">…</span>
<span class="st-sticker st-sticker--round">pick<br>one!</span>  <!-- a round seal -->

<i class="st-tape lib-tilt" style="top:calc(var(--u)*-18); left:calc(var(--u)*160); --tilt:-4"></i>   <!-- inside a positioned parent -->
<i class="st-tape st-tape--clear"></i>

<span class="st-stamp">Dec 3</span>                             <!-- red rubber stamp -->
```

Tilt them a few degrees with `lib-tilt` and `--tilt`. Nothing in this family sits perfectly straight.

## Polaroid

```html
<figure class="lib-at st-polaroid lib-tilt" style="--x:1010; --y:150; --w:480; --tilt:4">
  <img src="…/io-2026-latte.jpg" width="675" height="900" alt="Describe what's in the photo." style="--ratio: 4/3">
  <figcaption>lattes at I/O, May ’26</figcaption>
  <i class="st-tape lib-tilt" style="top:calc(var(--u)*-18); left:calc(var(--u)*160); --tilt:-4"></i>
</figure>
```

`--ratio` crops the photo (default 4/3). Only our own photos, or open-licensed ones with credit, and no faces without consent.

## Index cards and the wall

```html
<div class="lib-at st-wall" style="--x:100; --y:290; --w:1400; --cols:4">
  <div class="st-card"><i class="st-pin"></i><p class="st-card__d">Sep 24</p><p class="st-card__t">What GDG is</p></div>
  <div class="st-card"><i class="st-pin st-pin--sun"></i>…</div>   <!-- a sun pin marks the one that matters -->
</div>
```

`st-wall` is a grid that tilts each child a little in a repeating pattern. Override any child with `style="--tilt:0"`.

## Sticky notes

```html
<div class="st-note"><p class="st-note__n">1</p><h3>A title Google recognizes</h3><p>A badge on your profile.</p></div>
<!-- colors: (default pale yellow) st-note--mint, st-note--white, st-note--apricot -->
```

## Marker drawings

Inline SVG strokes in red pen. Draw them by hand in the `viewBox` and place them with `lib-at`. They're decoration, so mark them `aria-hidden`.

```html
<!-- an arrow -->
<svg class="st-mark lib-at" style="--x:960; --y:560; --w:260" viewBox="0 0 260 160" aria-hidden="true">
  <path d="M10 140 C 60 150, 140 120, 200 40"/><path d="M178 44 L 202 36 L 206 62"/>
</svg>
<!-- a circle around something -->
<svg class="st-mark lib-at" style="--x:1110; --y:560; --w:400" viewBox="0 0 400 180" aria-hidden="true">
  <ellipse cx="200" cy="90" rx="190" ry="78" transform="rotate(-4 200 90)"/>
</svg>
<!-- st-mark--ink draws in black pen instead -->
```

## Checklist

```html
<ul class="st-checks">
  <li class="is-done">Pick the hackathon as the spring goal</li>   <!-- red tick -->
  <li>Choose the date together</li>
</ul>
```

## String timeline

A hand-drawn line with notes hanging off it. Draw the line in the SVG; put one note per stop.

```html
<div class="lib-at st-string" style="--x:60; --y:220; --w:1480">
  <svg class="st-mark st-mark--ink" style="position:relative" viewBox="0 0 1480 140" aria-hidden="true">
    <path d="M20 80 C 160 40, 260 110, 400 70 S 650 40, 760 82 S 1000 110, 1120 66 S 1330 40, 1440 76"/>
  </svg>
  <div class="st-string__stops" style="--cols:5">
    <div class="st-note" style="--tilt:-2"><h3>Pick the date</h3><p>Fill the team.</p></div>
    …
  </div>
</div>
```

## Good with

- An **Editorial** headline and kicker on a studio paper sheet: handmade, but easy to read.
- A studio polaroid or sticky note visiting a **Poster** field. The contrast with the flat color is the point.
- Pinned cards under an **Editorial** masthead, for a recap that feels warm without losing its structure.
