# Poster

The hallway poster. Solid fields of club green and sun yellow, numbers you can read from the back row, and diagrams that are the whole point of the frame. It's the loudest family, so use it where a deck turns or asks: the cover, the count, the plan, the last slide.

**Reach for it when** one idea needs to land hard, or the content has a shape: a split, a count, a timeline, a ranking.
**Skip it when** there's a lot to read. Long text on a solid field gets tiring fast. Put it on [Editorial](../editorial/README.md) paper instead.

See every piece in [catalog.html#poster](../catalog.html#poster). Snippets assume a `.lib-stage > .lib-frame` (see the [library README](../README.md)).

## Fields

| Class | What it is |
|---|---|
| `po-field` | A light mist field with dark green ink. |
| `po-field--green` | Club green, white type. |
| `po-field--deep` | Deep green, white type. |
| `po-field--sun` | Sun yellow, dark ink. Yellow never carries light text. |
| `po-field--pale` | Pale mint, dark ink. |

Green leads. Sun can fill up to half a frame. Never add red or blue fields: four colors together read as Google's logo, and that's off limits.

## Splits

```html
<!-- Two fields side by side. --split is the first one's width in frame pixels (default 1000). -->
<div class="lib-stage"><div class="lib-frame po-split" style="--split:1000">
  <div class="po-field--green">…</div>
  <div class="po-field--sun">…</div>
</div></div>

<!-- Stacked instead: po-split po-split--rows (--split is the first one's height, default 430) -->

<!-- A diagonal cut between two colors -->
<div class="lib-frame po-diagonal" style="--c1: var(--lib-green); --c2: var(--lib-sun); --cut: 68%">…</div>
```

## Type

```html
<p class="po-label">Meeting 11 · Thu Dec 3</p>     <!-- mono label -->
<h1 class="po-head">What we did, and what we build next.</h1>   <!-- 132 px; --m 92, --s 64 -->
<p class="po-sub">A sentence or two under the head.</p>
<span class="po-giant">11</span>                    <!-- 760 px; po-giant--m is 440 -->
```

A giant numeral is meant to bleed off the edge of its field. Place it with negative offsets and let the field crop it.

## Stripes

A short list as full-height vertical bands, each label turned on its side. Seven fits a frame. The ramp classes run green to sun in order.

```html
<div class="po-stripes" style="--cols:7">
  <div class="po-ramp-1"><i>Sep 24</i><span>What GDG is, and I/O</span></div>
  <div class="po-ramp-2"><i>Oct 1</i><span>Your resume</span></div>
  …
  <div class="po-ramp-7"><i>Nov 19</i><span>Stand out</span></div>
</div>
```

## Blocks

A 2 × 2 (or 3 × 1) grid of color fields, each with a big faded number in the corner.

```html
<div class="lib-frame po-blocks" style="--cols:2">
  <div class="po-field--green"><h3>A title Google recognizes.</h3><p>A badge on your profile.</p><span class="po-blocks__n">1</span></div>
  <div class="po-field--sun">…<span class="po-blocks__n">2</span></div>
  <div class="po-field--deep">…</div>
  <div class="po-field">…</div>
</div>
```

## Gantt

Workstreams across months. Bars take `--from` and `--to` in months from the first column, so `--from:1; --to:2.5` runs from the start of the second month to the middle of the third.

```html
<div class="lib-at po-gantt" style="--x:80; --y:270; --w:1440; --months:6">
  <div class="po-gantt__head"><span></span><div><span>Dec</span><span>Jan</span>…</div></div>
  <div class="po-gantt__row"><b>Google</b>
    <div class="po-gantt__track">
      <span class="po-bar po-bar--deep" style="--from:1; --to:2.2">Ask Google</span>
    </div>
  </div>
</div>
<!-- bar colors: (default green) --deep --bright --soft --pale --sun -->
```

Add a key when the colors mean something:

```html
<ul class="po-key">
  <li><i style="--c: var(--lib-green-deep)"></i>Google asks</li>
  <li><i style="--c: var(--lib-sun)"></i>The day</li>
</ul>
```

## Stat strip

Three to five big numbers in a row. Works as a footer band on any ground.

```html
<div class="lib-at po-stats" style="--x:0; --y:640; --w:1600; --cols:4">
  <div class="po-field--green"><b>5</b><span>months to plan it</span></div>
  …
  <div class="po-field--sun"><b>1</b><span>day at RCC</span></div>
</div>
```

## Bar chart

Horizontal bars, largest first. The top bar turns sun on its own. Use only real numbers, and say where they came from in the speaker notes or a caption.

```html
<ol class="lib-at po-chart" style="--x:80; --y:250; --w:1000; --max:37">
  <li><span>Oct 8 · STAR</span><i style="--v:37"></i><b>37</b></li>
  <li><span>Oct 1 · Resume</span><i style="--v:33"></i><b>33</b></li>
</ol>
```

## Ticker

A repeated phrase as a band, with a star between each. It doesn't scroll: motion like that is distracting in a talk.

```html
<div class="lib-at po-ticker po-field--sun" style="--x:0; --y:800; --w:1600">
  <span>Thursdays 2:30</span><span>BLCIS A-210</span><span>Thursdays 2:30</span>
</div>
```

## Good with

- **Editorial** headlines on a poster field, with the italic phrase recolored to sun on dark green.
- **Studio** sticky notes next to a gantt, for the parts of a plan that are still open.
- An **Editorial** step list in the light half of a poster split, for an ask with steps.
