# Editorial

The club's own magazine. Type does most of the work: an oversized headline with one phrase set in italic green, hairline rules, small mono labels, and captions that tell you something. It's the calmest family, which makes it the best one for reading and the easiest one to mix with the other two.

**Reach for it when** you want a frame or page to feel considered: a cover, a contents page, a feature, a timeline, an article, a table.
**Skip it when** the room needs energy more than clarity. That's what [Poster](../poster/README.md) is for.

See every piece in [catalog.html#editorial](../catalog.html#editorial). Every snippet below assumes it sits in a `.lib-stage > .lib-frame` (see the [library README](../README.md)), but each piece also works in a `.lib-band` on a page.

## Grounds

| Class | What it is |
|---|---|
| `ed-ground` | Warm paper, near-black ink. The default. |
| `ed-ground ed-ground--ink` | Near-black ground, paper-colored type. Kickers, numbers and italic phrases switch to soft green. Use it for one turn in a deck, not the whole deck. |

```html
<div class="lib-stage"><div class="lib-frame ed-ground"> … </div></div>
```

## Furniture

Small pieces that make a frame feel like a page of something.

```html
<!-- Masthead across the top: what this is, left; where we are, right -->
<div class="ed-masthead"><span><b>GDG on Campus RCC</b> · The meeting</span><span>Issue 11</span></div>

<!-- Footer line: a note or source on the left, page number right -->
<div class="ed-footline"><span>Date not set yet.</span><span>12</span></div>

<!-- A huge outlined number in the background. aria-hidden: it's decoration. -->
<div class="lib-at ed-folio" style="--x:1200; --y:520" aria-hidden="true">11</div>
<!-- ed-folio--solid fills it green instead -->
```

## Type

```html
<p class="ed-kicker">Leadership · Spring 2027</p>            <!-- small green mono label -->
<h1 class="ed-head">What we did, and what we <em>build next.</em></h1>
<h2 class="ed-head ed-head--m">…</h2>                         <!-- 96 px -->
<h2 class="ed-head ed-head--s">…</h2>                         <!-- 72 px -->
<p class="ed-dek">One or two sentences that set up the page.</p>
<p class="ed-byline">Built and run by this club</p>           <!-- quiet mono credit -->
<span class="ed-num">01</span>                                <!-- mono numeral -->
<hr class="ed-rule">  <hr class="ed-rule ed-rule--hair">      <!-- heavy and hairline rules -->
```

The `<em>` inside a headline is the family's signature: one short phrase, the one you'd say louder. One per headline.

## Figure

The caption is a sentence, not a label. Start with what it is in bold, then why it's here and whose photo it is.

```html
<figure class="lib-at ed-figure" style="--x:1000; --y:130; --w:520">
  <img src="…/gdg-na-summit-2026.jpg" width="1600" height="900" alt="Describe what's in the photo.">
  <figcaption><b>GDG Summit, May 2026.</b> Organizers from across North America. Photo: Google, shared with the chapter.</figcaption>
</figure>
```

## Contents

A numbered list that flows into two columns. `--rows` sets how many go in the first column.

```html
<ol class="lib-at ed-toc" style="--x:80; --y:250; --w:920; --rows:4">
  <li><span class="ed-toc__n">01</span><span class="ed-toc__t">What GDG is, and our trip to I/O<span class="ed-toc__d">Sep 24</span></span></li>
  …
</ol>
```

## Pull quote and spread

```html
<blockquote class="ed-pull">Every one of these is something a hackathon asks you to do in a day.<cite>Where this is going</cite></blockquote>

<!-- One sentence across the whole frame. Pairs well with ed-ground--ink. -->
<p class="lib-at ed-spread" style="--x:80; --y:200; --w:1380">We’re hosting our own hackathon, <em>here, at RCC.</em></p>
```

## Features

Two to four numbered columns under heavy rules. Set the count with `--cols`.

```html
<div class="ed-features" style="--cols:4">
  <div><span class="ed-num">01</span><h3>A title Google recognizes</h3><p>The organizer badge on your profile.</p></div>
  …
</div>
```

## Months

A timeline as big month names. The current month goes green (`is-now`), the destination goes italic (`is-end`), and the rest stay quiet.

```html
<div class="ed-months" style="--cols:6">
  <div class="is-now"><span class="ed-months__m">Dec</span><p><b>Pick the date</b>Fill the team.</p></div>
  <div><span class="ed-months__m">Jan</span><p><b>Go public</b>The Bevy page.</p></div>
  …
  <div class="is-end"><span class="ed-months__m">Day</span><p><b>Build, demo, judge</b>Then the survey.</p></div>
</div>
```

## Steps and table

```html
<ol class="ed-steps">                      <!-- numbers itself: 01, 02, … -->
  <li><div><b>Pick a seat</b><span>Tell an officer which one you want.</span></div></li>
</ol>

<table class="ed-table">                   <!-- hairline rows, no boxes -->
  <thead><tr><th>Seat</th><th>What you own</th></tr></thead>
  <tbody><tr><td>Treasurer</td><td>Budget and ASRCC funding</td></tr></tbody>
</table>
```

## Article (pages)

For a guide or page that people actually read. Two columns with a drop cap, and a sidebar for the numbers. Use it in a `.lib-band`, not a stage, so it reflows.

```html
<div class="lib-band ed-ground">
  <p class="ed-kicker">The spring hackathon</p>
  <h2 class="ed-head ed-head--s">Why we’re hosting one, and how you can help.</h2>
  <div class="ed-article">
    <div class="ed-article__body"><p>First paragraph gets the drop cap.</p><p>…</p></div>
    <aside class="ed-article__side">
      <ul class="ed-glance"><li><b>5 months</b><span>from today to the day</span></li></ul>
    </aside>
  </div>
</div>
```

## Good with

- **Studio** pieces on an editorial ground: a row of pinned cards under an editorial headline, or one red-pen note in the margin.
- **Poster** stat strips as a footer band on `ed-ground--ink`.
- Editorial type on a **Studio** paper sheet, for a page that feels handmade but reads cleanly.
