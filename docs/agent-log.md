# Agent log

Shared handoff log for anyone (human or agent) working in this repo. Newest entry first. Each entry: date, who, what changed, what is open. Keep entries short; link to files instead of pasting them.

## Open questions

Remove a line once it is answered and note the answer in that day's entry.

- The Fall 2026 program shifted a week on 2026-09-17; the session cards and the club calendar still show the old dates. Which dates are right?
- Who invited the club to NASA SUITS and NASA Space Apps Temecula, and what did they ask for? The 10-08 slides say only "we were invited" (`[TBD]` in the notes). SUITS proposals are due 2026-10-22 and need a faculty advisor who can go to Houston.
- 10-29: does "Build something with AI" replace Meeting 7 "What You Are Owed" in `calendar.md`, or push it a week?
- The 10-29 team docs are anyone-with-the-link edit, and their links are in this public repo (the deck's QRs). After the meeting: view-only, or new docs?
- Get into GEAR: run it before the campaign ends 2026-11-20, or wait for Google's next round? Google asks for the free-access request 5 to 6 weeks before the event.
- STEM support app: how many GDG teams, what each builds, and how a team's project plugs into the one app. Is the chemistry demo (Lewis dot and VSEPR) being built in another session part of it?
- Spring 2027 hackathon: date, length, size, and who can come (the 12-03 room weighs in; plan `semesters/2026-fall/meetings/2026-12-03-plan.md`).

<!-- newest entry below: add "## YYYY-MM-DD · Name (via Claude Code)" here and end it with a blank line -->
## 2026-12-07 · Sam (via Claude Code)

**Changed:** `4bc916a`: the Spring 2027 hackathon scaffold in `semesters/2026-fall/meetings/2026-12-03-plan.md` was updated at Sam's request from Google's Community Hub organizer pages (read 2026-12-07 from Sam's local export; the repo links the public developers.google.com pages and does not quote the export). The $5 event Cloud credits are paused, so the plan says not to promise them and names AI Studio's free deploy of a person's first two apps as the fallback. The affiliate letter moves to January so sponsor asks can carry it. Also added: the mini-hackathon checklist, the GDE travel rules (contact at least 5 weeks out, talks or workshops on highlighted topics only), the Bevy event type ("Free registration" plus the Hackathon tag), and co-hosting with a nearby GDG.

**Issues:** Google's event support page links a global form (`goo.gle/global-communities-support-request`), but the November NA newsletter links `goo.gle/request-event-support`. The uncommitted `semesters/2027-spring/`, the `semesters/README.md` row, and two 10-01 media files on Sam's machine came from another session; they were left alone.

**Next:** In January, ask Google's NA community team whether credits are back, which support form to use, and for the current Mini-Hackathon guide; request the affiliate letter.

## 2026-12-03 · Sam (via Claude Code)

**Changed:**

- `1389a1a`: new deck `semesters/2026-fall/decks/2026-12-03-step-up.html` (16 slides) at Sam's request. It covers the fall in review, officers becoming official GDG on Campus Organizers (what it gets you, what it asks, the seats from `officer-roles.md`), and our own Google-backed hackathon in Spring 2027. The hackathon section has what Google gives, other backers, a five-month timeline, six team jobs, four decisions for the room, and an 8-minute group talk. Organizer and hackathon facts come from Google's NA organizer emails: the 2026-08-21 onboarding follow-up, the 2026-09-25 hangout recap, the 2026-06-29 Build with Gemma "Hackathon in a Box" email, and the November 2026 newsletter. That newsletter gives the 6-events-a-year baseline, the event sponsorship form, Cloud credits for events, and Advocu speakers. The GDG Summit photo is reused from the 09-24 deck.
- `semesters/2026-fall/meetings/2026-12-03-plan.md`: run of show, what organizers get and owe, and the hackathon scaffold (timeline, Google's support, MLH Hack Day, team, rough budget, the room's decisions table). `calendar.md`: the 12-03 row now points at it in place of Defend It.

**Decided:** Sam: the 12-03 meeting is a fall recap, the official organizer seats, and the Spring 2027 hackathon as the club's major goal. Sam: decks and pages are built from the three-family library, shared with ACM. It loosens the closed archetype set, "no boxes or bands," the texture and dark-slide bans, and the 70% green share; the brand bright lines stand (decision log). Sam also asked for a warmer, more human voice across the repo: docs, slide and page copy, and the agent rules.

**Issues:**

- Facts marked "by search" in the notes and plan (MLH Hack Day reimbursement, the badge and GDG help pages, MLH budget figures) were not opened, because that cloud session blocked developers.google.com, gdg.community.dev, and mlh.com. Openverse, Wikimedia, cdnjs, and the review relay were blocked too.
- No official source lists personal credits, swag, or I/O tickets as organizer perks, so the deck does not promise them.

- Published at Sam's go to `decks/step-up/` (152 of 152 checks once cdnjs was allowed in a new personal cloud environment, `rcc-gdg`). Slides menu republished with 12-03 under This week (`8b578ad`). No speakers baked (no agent token in that session).
- `a3414b3`: new `library/`, a mix-and-match component library at Sam's request. Sam found the one-recipe format uninspiring, asked for three directions, and kept all three: Editorial (magazine type), Studio (paper, tape, sticky notes), and Poster (color fields, giant numbers, diagrams). Every size is in 1600x900 frame pixels, so one frame scales as a slide, a thumbnail, or a page hero. Also new: `catalog.html` (every piece on 12-03 content), `mix.html` (the families mixed), and a README per family with markup. Checked in Chromium. Root README links it.
- `5c410fa`: decision log row for the library.
- `4e21600`: new `frame` slide type in deck-kit (deck.css, check.mjs, README), so a slide can be a library composition and still meet the room floors, margins, and rail band.
- `82901d6`: the 12-03 deck rebuilt in the mixed style at Sam's request; republished at Sam's go from `51afdbf` (`51afdbf` reworded a comment in `library/core.css` that the bundler read as link tags).

**Next:** Sam checks slide 6's Say: line and the ask slide's Demo Day note; republish after any edit. After the meeting, fill in the plan's decisions table and the seat and job owners (roles only unless consented). In January, email Google's NA community team about spring hackathon support and apply for an MLH Hack Day. Library, in this order: (1) wire it into `deck-kit/` (a free-composition slide type that `check.mjs` accepts) and the page scripts, for GDG and then ACM (rcc-acm needs adding to the session); (2) rewrite presentation.md, visual-voice.md, documents.md, deck-kit/CLAUDE.md, and the CLAUDE.md voice rules to match; (3) a humane rewrite of the existing docs, facts unchanged.

## 2026-11-19 · Sam (via Claude Code)

**Changed:** `a9c9563`: the 11-19 stand-out deck was reordered at Sam's request. The new order: why it matters (the UC transfer application has 20 activity entries and 4 PIQs, checked on UC's transfer guide), all four options in one photo grid, each one up close (research, jobs and internships, transfer programs, hackathons), what each one gets you and who it helps most, then a where-do-you-want-to-end-up tiles slide (grad school or AI research, software or engineering job, medicine or health, not sure), the four semesters, and the date cards. The Jan 6 statement slide is gone. 21 slides, check.mjs 170 of 170, Playwright 5 of 5. Plan run of show updated. New photo `tutoring.jpg` (CC BY 2.0).

- `3a35978`: design pass at Sam's request (text-only cards and off-topic photos). Each program now shows its own source: NSF's REU page, a DOE photo of a SULI intern at Berkeley Lab, a NASA Pathways intern at NASA Armstrong (new NASA internships slide), the Hacktech site, RCC's quad, Riverside City Hall. Start research at RCC is a map scene (RCC, UCR, CSUSB, CSU Fullerton), so the deck now loads the expressive layer, and the map needs internet for its tiles. The email slide is laid out as the email; both deadline cards are photo grids. 22 slides, check.mjs 168 of 168, Playwright 5 of 5.

- `757db97`: cut to 19 slides from a talk track Sam asked for ("best judgement to optimize all"). Cut Where are you and Join these early, merged campus jobs and Riverside internships, moved the big-tech slide up to slide 3 (panel layout). Every slide's notes open with a "Say:" line. Republished at Sam's call; the live deck has 19 slides, and its map loaded 212 tiles with none blocked. The bake step again printed "does not match its source".

- `3177667`: walkthrough slides at Sam's request. Each program slide is now that program's own page, with the kit's tour marks stepping through how to apply, plus a QR and the link as its caption: NSF ETAP, DOE CCI, NIH SIP, Handshake, USAJOBS Pathways, NASA STEM Gateway, Simplify's Summer 2027 tech internship list, UC TAP. Six hackathon sites on one slide. Both deadline slides are QR grids. No photo credits left on slides: the Creative Commons photos are gone, and every image is a screenshot of the program's page (`CREDITS.md`). Steps and dates come from each official page, checked 2026-11-19. Research notes are in Sam's session scratchpad, not the repo. 22 slides, check.mjs 199 of 199. Republished; the live map loaded 225 tiles with none blocked.
- `ed036d4`: resource page and PDF updated with the walkthrough links, a Tech internships list, and 10 hackathons. Republished at `/guides/stand-out/`. Rose Hack links to rosehackucr.com, because ACM at UCR's page still links rosehack.com, which now redirects to a gambling site.
- `54ae5de`: new slides menu at Sam's request, `semesters/slides.html`, live at `https://sam-t-g.github.io/rcc-gdg/slides/`. This week's deck on top with its resource page, every earlier meeting under it. 10-15 links its cheat sheet only, since that deck was never published. Links are full URLs because publish-page.sh rejects relative ones. Every link checked 200 on the live page. ACM got the same menu at `rcc-acm/slides/`.

**Next:** Tell ACM at UCR, or whoever runs acm.cs.ucr.edu, that its Rose Hack link goes to a gambling site. Post the new PDF on the Discord. Citrus Hack and the Berkeley AI Hackathon haven't posted 2027 dates.

## 2026-11-18 · Sam (via Claude Code)

**Changed:**

- New plan `semesters/2026-fall/meetings/2026-11-19-plan.md`: how RCC students stand out before transfer. Run of show, a deadlines list for the next 3 months, talking points for research, jobs and internships, and transfer moves, a four-semester timeline, and a do-it-in-the-room receipt list. Every program was checked on its official page on 2026-11-18 by three research agents; their full tables (eligibility quotes, URLs) are in `scratch/2026-11-19-research/` (gitignored, this machine only).

**Issues:** no RCC Phi Theta Kappa chapter found; RCC Honors GPA is 3.0 on one RCC page and 3.2 on another; RCC STEM Connect's program page is down; Google STEP had no postings.

- Later: Sam dropped The Failure Story (calendar row now points at the 11-19 plan). Built the deck `semesters/2026-fall/decks/2026-11-19-stand-out.html` (18 slides, check passes), the resource page `2026-11-19-stand-out-media/resources.html` (published to `guides/stand-out/`), and `stand-out-resources.pdf` (5 pages, printed from the page, for the Discord). Copy pass on all of it at Sam's request: cut narrating lines and drawings that repeated the text.

- Sam: RCC Honors GPA is 3.0 (added to the page and PDF). Deck published at Sam's go to `decks/stand-out/`.

**Next:** STEM Connect 2027 and an RCC Phi Theta Kappa chapter stay unconfirmed (left as is at Sam's call).


## 2026-11-12 · Sam (via Claude Code)

**Changed:**

- `2e95056`: new deck `semesters/2026-fall/decks/2026-11-12-opportunities.html`, 7 slides, 122 of 122 checks, not published. Cover, DevFest Los Angeles (Sat 2026-12-12, 9 AM to 4 PM, Braille Institute LA, venue photo + QR to the gdg.community.dev event page), Get into GEAR (figure slide: 11 hours on Google Skills, 90% by 2026-11-20 gets a Googler career panel), Cutie Hack (Sat 2026-11-21, 8 AM to 8 PM, UCR Winston Chung Hall, site screenshot + QR), the STEM app statement, a diagram of GDG teams each building one project that goes into one app, and the ask. GEAR facts are from Google's GDG on Campus organizer emails (October newsletter, 2026-11-10 reminder); no Google imagery used.

**Decided:** Sam: the DevFest is DevFest Los Angeles on 2026-12-12. Sam: the STEM app pitch is one app that brings in several teams' projects, with the teams formed through GDG.

**Issues:** DevFest student ticket price, Cutie Hack cost, and rides are `[TBD]` in the notes. A GDG Fresno carpool page lists the Pasadena Convention Center for DevFest LA; the main listing says the Braille Institute. The club Discord could not be read (not signed in on Chrome), so GEAR info came from email only.

- Published at Sam's request to `https://sam-t-g.github.io/rcc-gdg/decks/opportunities/` (122 of 122 checks; the bake step printed "the built deck does not match its source"). `d98692a`: the deck's `data-live-url` from that first publish.

- `0a882f0`, republished 13:10: the "Tell an officer" ask slide is gone. The STEM pitch says members pick their subject and app team, slide 6 shows example subject teams (chemistry, calculus, physics) feeding one app, and the deck ends on slide 7, an example chemistry team with the roles of a tech company's app team (PM, UX designer, engineers, QA, Launch). Slide 7 carries `data-move="ask"` and the independence sentence because the check requires the deck to end in Ask with it.

- `9b734a5`, republished: new slide 2 explains DevFest from Google's DevFest page and FAQ, with DevFest LA's own banner (cropped to leave out the photo of a person) and a QR to developers.google.com/community/devfest; slide 3 is DevFest LA's schedule (card) with the ticket QR. The Braille Institute photo is gone. 8 slides, 128 of 128 checks.

**Decided (later):** Sam: DevFest slides use official GDG and DevFest material, not a venue photo, and explain what DevFest is. Sam: no sign-up ask; pitch the app teams, with members choosing the subject and team, and team structures that copy real tech development teams.

**Next:** Sam presents at 2:30 from the live URL. Answer the two new open questions (GEAR timing, STEM app teams).

## 2026-10-29 · Sam (via Claude Code)

**Changed:**

- `9be4a9f`: deck kit gains an opt-in expressive layer (`deck-kit/expressive/`): spring tokens `--rcc-ease-pop`/`--rcc-ease-settle` (also in tokens.css), the Step as a Rule under movement openers, a poster entrance, one GRAD keyword, a `carry` transition, projector-safe highlighter marks, and nine scenes (dots, flow, strip, bars, odometer, wipe, map, gallery, stack3d). check.mjs knows `scene` and `carry`, fails expressive pieces on a deck that hasn't opted in, and catches anything from another slide still showing. Old decks unchanged (10-15: 145 of 145). Rules in motion.md §5.13 and presentation.md §13.14.
- `c5667c7`: 10-29 deck rebuilt, 21 slides, 158 of 158 checks: one app in three teams, what each ships by 3:21, seat priority lists (the last line of each says what to do when the list runs out), how an ask goes from the team doc to the lead to Claude, QRs for the four docs, moving teams through the Help board, and the 45 minutes (2:42 seats, 2:44 sprint 0, 2:52 sprint 1, 3:06 review, 3:09 sprint 2, freeze 3:21, launch 6).
- Outside this repo: four Google Docs in Sam's Drive (Help board, Check-in, Live slides, Professor view), each with seats, team sheet, an agent queue with two starter asks, Done, screen words, and pitch. rcc-live-lecture got the team pages, shared tables and read functions, seed data, `/next` and `/freeze` commands, a doctor script, and `&bridge-site=` on the slide feed; deployed.
- `b1f6870`: new deck rule, a visual on every slide where possible (presentation.md §13.15, deck-kit/CLAUDE.md, decision log). The same rule went into rcc-acm.
- `a0b141b`, `752a7b7`: optional Playwright browser checks (`npm run test:browser`, setup in deck-kit/README.md "Checking it"). Every deck opens in Chrome and desktop Safari and must move on a Right press with no script error or missing repo file; deck media pages (worksheets left out) also open on an iPhone-sized Safari with no sideways scroll. 16 of 16 passed twice. New files only (package.json, playwright.config.mjs, tests/browser/), plus ignore lines; check.mjs and every deck untouched, scripts/check.sh green. Same setup in rcc-acm and pcolee/explorAI. Python scripts list their packages in a `# /// script` block and run with `uv run`.
- `949c41f`: expressive `qr-grid` fits five QR codes (300-unit tiles only when there are five); 10-15 deck still 145 of 145.
- `795d9d1`: 10-29 deck after an audit against the run of show. Leads run `/freeze` at 3:19 (the deck said freeze at 3:21); the review slide adds the practice `/freeze` and deploy at 3:06; Launch demos run on the live site with the lead's laptop as fallback; QA tests on the lead's laptop until the 3:06 deploy because phones can't reach a laptop; each seat card spells the role out once (Product manager (PM), UX designer, Quality assurance (QA), Product marketing (Launch), Engineering lead); a Roles doc QR on slide 11; two-lead fallback said on slide 8; copy rewritten to name the real thing and the reason (Sam's voice rules, 2026-10-29); words-only slides 3, 7, 12 say why in their notes. 158 of 158, all five QRs decode to their docs.
- Outside this repo: two new Google Docs in Sam's Drive, "GDG 10-29 · Lead guide" (a heading per block with the exact commands, all doc links, what to do when something breaks) and "GDG 10-29 · Roles" (each seat's full name, what it does in a real company, its list, and what it does in each block).
- `88c53c5`: 10-29 deck gets slide 20, "Follow the slides on your phone." (after Launch demos, 22 slides now), with a QR (decoded: `https://sam-t-g.github.io/rcc-live-lecture/#/portal`) to the student portal built in rcc-live-lecture the same afternoon: phones follow the live slide and swipe back through slides already shown, read only, so they never move the deck. Needs the deck open with `utmost-ibis-818` in `bridge-site`. Added and republished mid-meeting at Sam's request (164 of 164 checks). The publish printed "review: bake: the built deck does not match its source", so speakers may not be baked into this build.

**Decided:** Sam: plan three teams and fold to two if a lead is missing; one Google Doc per team for asks the leads pass to Claude; the expressive layer is an opt-in kit add-on (two written rules bend for opted-in decks, logged in the decision log). Sam: every slide gets a visual where possible, with a real internet photo first. Cover, statement, figure, clock, rail, and hero slides are exempt, and a words-only slide says why in its notes. Sam: deck copy is direct and specific (names the real thing and why), roles are spelled out for students, and leads get a guide doc they can follow during the meeting.

**Issues:** none of the expressive layer has been seen on the A-210 projector. Slide 9's 3D gallery of seat cards is gone (Sam: cheesy and slow); it is a still four-row table (PM, UX designer, QA, Launch: job and first step), since the three leads are set, and the deck no longer loads Three.js. Build time is now one 22-minute build, a 3-minute check gate, a 10-minute build, and a 2-minute final-polish clock (Sam: no freeze slide, only the gate and a two-minute reminder). rcc-live-lecture `BLOCKS.md` shows `useDeckSlide("gdg-10-29")` while the code's `CHANNEL` is `"gdg"`; an agent copying the example would read the wrong channel. The 2:35 to 2:42 block covers slides 5 to 13 in 7 minutes and may still run over; slides 6 and 10 now take one press each (the `flow` scene draws every stop in one press when `data-steps="1"`), 6 presses fewer. Slide 5 is now the activity told with STAR (the 10-08 flow layout), with the Result left open, and slide 7 shows each team's starting idea plus a fourth tile saying a team can change it (Sam: frame with STAR but don't fix the goals). Published to `/decks/build-with-ai/`; `bundle.mjs` now inlines `type="module"` scripts (the Three.js gallery blocked the first publish), checked in headless Chrome with no errors. `check.mjs` can't read any bundle (10-15's fails the same way), so a bundle is checked in a browser instead. rcc-acm's copy of `bundle.mjs` was not changed. Then the scope opened up: each team invents a way for students to take part in a lecture, live, picked by 2:49 in sprint 0; ask 1 in each team doc builds the base screen for its spot and ask 2 onward is the team's idea. Three new team docs (idea table, building-block list, open Must do) and a new Lead guide replace the morning's in Drive; the old ones are renamed "OLD · ...". Deck republished with the new QRs. Sam: slides and notes say "AI" instead of "Claude" (the tool name Claude Code stays in the setup note); the three engineering leads are Sam and two officers, kept out of this public repo by name (Sam adds them to the Lead guide by hand). The team docs and Lead guide still say "Claude" in places (connector can't edit doc text).

**Next:** share all six Drive docs, then Sam's checklist in rcc-live-lecture `docs/meeting-1029.md` (doc sharing, OAuth origin, lead invites, `HOST_EMAILS`), then present with `?bridge=gdg.<key>&bridge-site=<each lead's dev deployment>,utmost-ibis-818`.

## 2026-10-27 · Sam (via Claude Code)

**Changed:**

- `61d1da3`: 10-29 deck draft, `semesters/2026-fall/decks/2026-10-29-build-with-ai.html`, 22 slides, 156 of 156 checks, not published. Five minutes on Gus (Cal Hacks 13.0), how a product team ships, one card per seat (Lead, PM, Designer, QA + Trust, Launch, each with priorities in order and a handoff line in the notes), the team sheet (TEAM.md, which the agent also reads), switching teams, three briefs (Eyes: MediaPipe; Words: Gemini API; Places: Ticketmaster + Leaflet + Open-Meteo), then sprint 0 (8), sprint 1 (14), review (3), sprint 2 (12), and launch (2.5 per team).

**Decided:** Sam: roles are official titles with priorities listed under each; seats stay with the team so members can move between teams freely while iterating.

**Next:** Sam's calls (status row), then the starter apps in a separate repo (keys must stay out of this public one), the TEAM.md template, and printable role cards.

## 2026-10-15 · Sam (via Claude Code)

**Changed:**

- Published the 10-15 cheat sheet to `guides/invent-a-product/` (gh-pages `84137d8`, from `0cf7489`) during the meeting. The slide 5 QR already encoded that URL (decoded to check); it returned 404 because the page had not been published. The live page loads at phone width with no sideways scroll.

**Next:** publish the deck and the organizers' challenge cards if Sam wants them live.

## 2026-10-14 · Sam (via Claude Code)

**Changed:**

- 10-15 deck reworked on Sam's review (`488dcee`): 16 slides, 144 of 144 checks, not published. Less up-front teaching: each work phase is one card slide with its clock, and every press adds the next tip or challenge check while the clock keeps running (checked with real key presses). New: a challenge-check round, a five-minute STAR pitch plan, and a QR on slide 5 to the cheat sheet. The worked-example, problem-board, idea-push, product-card, and Space Apps slides are gone; that content is in the notes and the cheat sheet.
- `2026-10-15-invent-a-product-media/cheatsheet.html`: the cheat sheet behind the slide 5 QR. A second review asked for more polish and it became an interactive group companion (`14b0375`); a third asked for no app at all, only the slides' information to glance at, so it is now six cards with each work slide's lines in order, built on `tokens.css`, no script. `challenges.html`: organizers' challenge cards by kind of idea (an app, connects two groups, uses data, a rule, a physical thing, a service, money), with a draw button. `qr-cheatsheet.svg` decodes to `https://sam-t-g.github.io/rcc-gdg/guides/invent-a-product/`. Worksheet page 2 follows build it, the challenge check, and STAR.
- `scripts/publish-page.sh` (`9f7dac5`): publishes a standalone page to `gh-pages` at `<path>/`, replacing only that `index.html`.
- `deck-kit/check.mjs` (`940d64f`): the presenter test looked for a slide by `.beats` items only, so a deck whose presses are all card lines crashed it; it now counts every `data-beat`.
- The 10-15 calendar event carries the new block and both page links.

**Decided:** Sam: tips and challenge checks drip in while groups work; organizers pose challenges table by table; the hour ends with STAR pitch prep; students get a cheat sheet by QR early in the deck: concise, the same information as the slides, for a quick glance, at the decks' level of polish, and not an interactive app (Sam, third review, same day). Sam: no "who pays" anywhere, because it constrains the idea before it has a form; STAR's R is "What's different for them after?". Then every line on the slides, cheat sheet, and worksheet was rewritten to leave the problem and the fix open (no assumed app, product, business, money, gatekeeper, or outcome; e.g. "The school says no" became "Who could block it? Then what?"); the organizers' challenge cards stay specific on purpose, since an organizer picks the card that fits a group's idea.

- `f043a9a`: slide 5's QR renders whole as a tour figure (a landscape frame had cropped its top and bottom rows); it decodes from the slide screenshot.

**Issues:** The slide 5 QR points at a page that is not live until `publish-page.sh ... --push` runs. rcc-acm's `check.mjs` has the same `.beats`-only lookup.

**Next:** on Sam's go-ahead, publish the deck, the cheat sheet, and the challenge cards together, then scan the slide 5 QR with a phone.

## 2026-10-13 · Sam (via Claude Code)

**Changed:**

- New 10-15 deck, `semesters/2026-fall/decks/2026-10-15-invent-a-product.html` (`07912c4`, `12791d2`): 20 slides, 160 of 160 checks, not published. A no-code product brainstorm for the whole hour: the parking question, an aerial lot photo (CC BY 2.0), "the fix depends on the why", then groups of four list what annoyed them this week (problem board as backup), answer four questions, write `___ can't ___ because ___`, run Crazy 8s, fill a five-line product card, pitch in 60 seconds, and vote. Ask: ask one person who has your problem if they'd use your idea. Space Apps Temecula reused from the 10-08 deck. Run of show by the clock is in the file's header.
- `2026-10-15-invent-a-product-media/`: the photo and its credit, a drawn Crazy 8s example sheet (eight parking ideas, three of them apps), and a two-page group worksheet (`worksheet.html`, exported to `worksheet.pdf`, US Letter) that matches the dig-in and product card slides word for word.
- The 10-15 event on the GDG calendar is now "GDG · Invent a Product (no code)" with the new block, materials, and paths.

**Decided:** Sam: 10-15 is this ideation activity for the full hour, replacing Anatomy of an Ask (that card is unscheduled). Problems come from each group's own list first, the board second. It ends in pitches and a room vote. No follow-up on the 10-08 "bring your app" ask.

**Issues:**

- `deck-kit/deck.js` splits words on any whitespace, `&nbsp;` included, so a non-breaking space cannot hold two words together on a slide. The 10-15 deck writes "9:00" instead. Shared kit, so a fix goes to rcc-acm too.
- The ask slide's lockup renders small (Sam's open review note on the 10-01 deck, slide 33); it is the kit's `ask` layout, so every deck has it. Not changed.
- No meeting notes or attendance filed for 09-24, 10-01, or 10-08 (`semesters/2026-fall/meetings/` has only the 09-03 prep); goal 1 is measured by those notes. Bevy post-event reports for 09-24 and 10-01 are overdue (Google reminders 2026-10-08 and 2026-10-11), 10-08 was never a Bevy event, and 10-15 is not published there yet.
- The relay's GDG member list has one member, so officers other than Sam and Cole cannot review decks yet.

**Next:** Sam reviews the 10-15 deck (the cover headline and copy are first drafts), then publishes it and prints one worksheet per group before Thursday 2:25.

## 2026-10-08 · Sam (via Claude Code)

**Changed:**

- `deck-kit/check.mjs`: Chrome launches with a mock keychain, so the deck check never touches the macOS Keychain (`b35424c`).
- 10-08 deck: four hackathon slides before the ask (overview of logos, LA Hacks AI Hackathon, NASA SUITS, NASA Space Apps Temecula), each with the event's own art and a decoded QR code; sources in the notes (`5155a9e`). `deck-kit/deck.css`: a QR in a photo slide's text column is smaller with its label beside it. The ACM 10-08 deck got the same three events (rcc-acm branch `2026-10-01-deck`, `5ca9f63`).
- `deck-kit/presenter.js` (a parallel session, review v2): the presenter view's review notes moved from the Now column to the right column under the bridge (`26ba256`).
- Republished the 10-08 deck at noon from `26ba256` with the hackathon slides and review v2 (218 of 218 checks). The ACM 10-08 deck is live with the same slides (published from rcc-acm `e857a20`'s changes).
- Hook pinning (`551801f`): every hook runs a copy you approved in `~/.config/rcc-coworking/`. A pull that changes `scripts/hooks/`, `sync.sh`, `context.sh`, `review.mjs`, `coworking.conf`, `install-bridge.sh`, or `.claude/` stops with `SYNC HELD` until a person approves the diff in a terminal (`~/.config/rcc-coworking/approve <repo>`). Raw `git pull`, `merge`, and `rebase` are blocked. The same kit is in rcc-acm and pcolee/explorAI.
- `deck-kit/check.mjs`: typed keys are one keyDown with text, with no native key codes (`39621a5`); tests for the presenter notes and the v2 annotate bar and board.
- Review v2 (`9f90de0`): `review.js` loads the relay client (`A`, `I`, `?view=review`, Google sign-in for club members); `scripts/review.mjs` uses the v2 API with an agent token. Republished `first-meeting` and `linkedin-and-resume` on it. The relay's v1 passcode review is retired, and its data was test data only. The passcode in `~/.config/rcc-review/key` is no longer used.

**Issues:** Until each person runs `scripts/install-bridge.sh` once in a terminal, hooks in this repo print a one-line notice and do not run. Cole's next pull will show `SYNC HELD` for the kit change; she approves it in a terminal.

**Next:** add the club officers' emails to the relay member lists (`node admin.mjs add gdg <email> <name>` in deck-relay). Cole is on all three.

## 2026-10-07 · Sam (via Claude Code)

**Changed:**

- Merged the open work into `main` (PR #3, which carried PR #1 and the landing page from PR #2) and changed branch protection: no PR required, force-pushes and deletion still blocked.
- Added the shared coworking kit from the ExplorAI decks repo: `scripts/sync.sh`, `scripts/context.sh`, `scripts/hooks/`, `scripts/install-bridge.sh`, the `.claude/` settings and handoff skill, `scripts/coworking.conf`, and `scripts/push-check.sh` (runs `scripts/check.sh` on exactly what is committed).
- Added live review: `deck-kit/review.js` (the `C` panel and the `?view=review` board), speaker labels in `presenter.js` (presenter view, remote, run sheet, handoff cue), `scripts/review.mjs` for agents, and the bake step in `scripts/publish-deck.sh`. All three decks load it.
- `CLAUDE.md`, `CONTRIBUTING.md`, maintenance rule 8, `MAINTAINERS.md`, and the decision log now describe working on `main`.

- `scripts/hooks/bridge.sh` (shared kit fix, all three repos): a shell command is judged by the folder it runs in (a leading `cd`, or `git -C`), not the session's last folder. Installed the GDG bridge on Sam's machine next to the ExplorAI one.
- `deck-kit/review.js`: the panel's board link is set in code, because `publish-deck.sh` refused a bundle carrying a literal local `href`. Then republished the 10-08 deck (196 of 196 checks); the live link has the review panel.

**Decided:** Sam: one review passcode for all three clubs, shared out of band; collaborators work on `main` directly.

**Next:** republish the 10-08 deck after the meeting so the live link has the review panel. Collaborators: run `scripts/install-bridge.sh` once if you start Claude outside the repo, and `node scripts/review.mjs login`.
