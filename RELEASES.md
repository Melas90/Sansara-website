# Releases

One production release a month at most (owner, 2026-10-15). Each entry says what went live,
how it was checked, and what is still open. Newest first. The deploy procedure is in the
`sansara-deploy` skill.

## Next release (planned 2027-01-15)

Nothing waits on `develop`. From the SEO plan (`agencia/marketing/seo/SEO-PLAN-2026-12-24.md`), pending the owner's
word: the Loop Starter address, titles and descriptions with the audience word, the parked Spanish page. Still open from
the backlog: privacy policy and legal notice, cookie consent for the Pixel (and for Calendly and YouTube on the landing).

## 2026-12-25, hotfix (Search Console verification)

Same day, a second push to `main`, on the owner's word ("la 3": verify Search Console through the site because the
all-inkl KAS password was not at hand). From `fix/search-console-verification` (`03bf712`), merged into `develop`.

- **Live:** every page carries `<meta name="google-site-verification" …>`; Netlify deploy `6b2e4e13ef12ceb87d3e1283`.
  **Code:** `main` = `88a08e8`, tag `release-2026-12-25-hotfix`.
- **Changed:** one line in `pages/_partials/head.html`. Nothing a visitor sees.
- **Checked:** `npm run verify` ok; the tag on `/` and `/system/` live; the owner verified the URL-prefix property
  `https://sansara-media.com/` in Search Console right after (API lists it as `siteOwner`).
- **Open:** the Domain property (`sc-domain:sansara-media.com`) stays unverified until the DNS TXT is added at
  all-inkl; keep the meta tag forever (removing it un-verifies). An old `wp-sitemap.xml` (2024) in the property is
  to be removed by the owner; `sitemap.xml` submitted.

## 2026-12-25

Outside the calendar, the third of December, on the owner's word ("deliver and implement what you already have in the
website, make a release now"). From `feature/seo-technical` (`1abdb34`). The why is in `decisions.md` (2026-12-25).

- **Live:** https://sansara-media.com/robots.txt, /sitemap.xml and every page, Netlify deploy `6b2dbb941b9cdb527452856c`
  (Netlify's build of `main`). **Code:** `main` = `057d408`, tag `release-2026-12-25`.
- **Changed:** nothing a visitor sees. `robots.txt`; `sitemap.xml` written by the build (seven pages: `/`, `/about/`,
  `/consulting/`, `/content/`, `/services/`, `/system/`, `/es/sistema/`); a canonical on every page (the ads landing
  keeps its canonical to `/system/`, now absolute); Organization data on every page and the two founders as Person data
  on `/about/`; `npm run verify` checks all of it; `sansara-website-v2.netlify.app` and the `index.html` file names
  forward to the one address.
- **Checked before:** `npm run verify` with the new checks; production build from a clean worktree (15 pages, no
  `/lab/`, no `/pocket/`); eight pages at 1366 and 390 px in headless Edge: no console errors, no failed requests, no
  sideways scroll, structured data parses; two independent reviews (code, SEO), their fixes applied (no mailbox in the
  schema, JSON-safe values, canonical read in any attribute order).
- **Checked after:** robots and sitemap answer 200 with the right content; canonicals and structured data on the live
  pages; the netlify.app host, `/index.html` and `/system/index.html` answer 301; `/lab/` and `/pocket/` 404;
  `/client-loop/` forwards with its query string; all pages 200. The form's code did not change, so no test lead.
- **Open:** Search Console and Bing Webmaster Tools are not verified yet (owner); the sitemap is submitted after that.
  `/loop-starter/` is still `noindex` with a canonical to `/system/` (owner's decision pending). No 404 page of our own.

## 2026-12-21

A fix to the day before's release, on Miguel's go ("Publish this in dollars"). The why is in `decisions.md`
(2026-12-20, later).

- **Live:** https://sansara-media.com/loop-starter/ and /system/, Netlify deploy `6b292599986c24f7a6c084a0` (Netlify's
  build of `main`). **Code:** `main` = `a3c5473`, tag `release-2026-12-21`.
- **Changed:** from $2,800 (was $3,150), the same price as the VSL's "from 2,500 euros"; the video is up to 1 minute (was
  3), and the drawing calls it a video, not a VSL; "Testimonials collected and written up" is out of the included list.
- **Checked before:** `npm run verify`; production build from a clean worktree of `develop` (15 pages, no `/lab/`,
  `/consulting/monthly/` or `/pocket/`); the price card, the drawing and the included list at 1440 and 390 px.
- **Checked after:** the new words on both pages and none of the old; the other pages answer, the internal ones are 404,
  /client-loop/ forwards with its ad tags; the Spanish page unchanged. Only the copy changed, so no new form test.

## 2026-12-20

Outside the calendar, on Miguel's go ("Can you do the deploy now?"). From `feature/hero-button-band` (`7dbce36`). The why
is in `decisions.md` (2026-12-20).

- **Live:** https://sansara-media.com/loop-starter/ and /system/ (shared copy), Netlify deploy
  `6b27d29925e809123bcf4c7b` (Netlify's build of `main`). **Code:** `main` = `2e0ac0a`, tag `release-2026-12-20`.
- **The offer:** one funnel with a video of up to 3 minutes, from $3,150 (was €2,500). Other funnels, longer videos and
  webinars are one line under the lists, with a link to the form (source "price: other funnels").
- **New:** the drawing of an example funnel after week 1; Alice Molteni as a client message; her clip and Alice's play in
  a pop-up (`sy-clip.js`; 3.8 and 4.7 MB, fetched only on a tap); the AI answer; "Why is it called the Loop Starter?".
- **Checked before:** `npm run verify`; production build from a clean worktree, no `/lab/`, `/consulting/monthly/` or
  `/pocket/`; 13 pages at 1366 and 390 px (errors, images, sideways scroll); the form with its POST intercepted.
- **Checked after:** the pages answer, the internal ones are 404, /client-loop/ forwards with its ad tags; price, drawing
  and clips on both pages; the form on the live page with its POST intercepted (its code did not change, so no test lead).
- **Open:** the Spanish page keeps 2.500 € (parked, on purpose); the Loop Starter ads still say "From €2,500".

## 2026-12-14, fifth upload

Miguel: "We need to have the same exact same name everywhere… landing page, VSL, domain", then "Please upload." From
`feature/hero-button-band` (`db16bb9`). The why is in `decisions.md` (2026-12-14, night).

- **Live:** https://sansara-media.com/loop-starter/, Netlify deploy `6b2050a9f05506a4b76d32c8` (Netlify's own build of
  `main`; no CLI upload this time, see Known). **Code:** `main` = `f1bad05`, tag `release-2026-12-14e`.
- **The landing is the Loop Starter:** it lives at /loop-starter/, its tab and link-preview title is "The Sansara Loop
  Starter, from discovery to a steady flow of clients". /client-loop/ forwards there (301, query string kept: `utm_*`,
  `fbclid`), so ads and shared links keep working. The form is still `lead` (Netlify email and CRM unchanged); the
  Meta event labels stay "client loop vsl"; no custom conversion or website audience in Meta used the old address.
- **Checked before:** `npm run verify` ok; production build, no `/lab/`, `/consulting/monthly/`, `/pocket/` or
  `/client-loop/` folder; a draft deploy (`6b204ea6eb462ce703a515aa`): the new address, the forwarding with ad tags,
  the three booking spots.
- **Checked after:** /loop-starter/ 200 with the new title; /client-loop/ and /client-loop 301 to it with the query
  string; /, /system/ 200; `/lab/`, `/consulting/monthly/`, `/pocket/` 404; every page at 1366 and 390 px; the form on
  the new page posts as `lead` (POST intercepted); the three booking spots on a phone; the film's events.
- **Known:** the site IS connected to GitHub (`Melas90/Sansara-website`, branch `main`, `npm run build`): every push
  to `main` builds and publishes production. Tonight's first four uploads were each published twice (Netlify's build,
  then the CLI upload), so about twice the credits. From now on: push `main`, let Netlify build, no CLI upload.
- **Open:** the YouTube title still reads "The Client Loop · Sansara Media (SDR test)" (Miguel: "Sansara Loop
  Starter"); loop.sansara-media.com still points at the old host; the review's word questions and the tickets.

## 2026-12-14, fourth upload

Miguel: "the additional button… And deploy, and that's all." A fourth production upload in the December slot, on his
go. From `feature/hero-button-band` (`fc55156`, `3d105d9`, `d3b7b52`). The why is in `decisions.md` (2026-12-14,
after the third upload, and night).

- **Live:** https://sansara-media.com, Netlify deploy `6b204b5de56376d6f743d010`. **Code:** `main` = `9297aca`, tag
  `release-2026-12-14d`.
- **More doors to the call on /client-loop/:** after the four weeks and in the free-call section, the hero's two doors:
  "Book your free call" opens the calendar directly, "Have a question first? Write to us." opens the form (it feeds the
  CRM and Netlify's email; Miguel kept it over a WhatsApp link). On a phone the longest stretch without a button went
  from 9.8 screens to 7.5. Price, its end and the closing band keep "Talk to us".
- **/system/'s scroll pop-up opens again** (broken since the second upload: `lead.js` called `hasAttribute` on the
  pop-up's plain object).
- **Week labels** on the step cards keep their last two words, and "2–3", together.
- **Checked before** (localhost and a worktree of `develop` at `9297aca`): `npm run verify` ok; production build, 15
  pages, no `/lab/`, `/consulting/monthly/` or `/pocket/`; every page at 1366 and 390 px; the form with the POST
  intercepted; the /system/ pop-up at both widths.
- **Checked after:** the live landing has the three pairs of doors and the fixed `lead.js`; /, /system/, /client-loop/
  200, `/lab/`, `/consulting/monthly/`, `/pocket/` 404; every page at 1366 and 390 px; the live form with the POST
  intercepted; each of the three "Book your free call" buttons opens the calendar and each question link the form, at
  1366 and 390; /system/'s pop-up opens with no errors. No test lead was sent for real.
- **Known:** four uploads in one day, each on Miguel's go; Chrissy has not seen today's changes.
- **Open:** Alice's "from scratch" next to "Probably not for you if…", "the pages" in step 2 next to "One sales page",
  step 1's strip repeating its bullet, support tickets three or five, step 1 wording A or B; whether price and the
  closing band get the two doors too; the CRM does not keep the form's message or the game's list.

## 2026-12-14, third upload

Miguel, late the same night: "you can update and deploy now", then "Deploy." A third production upload in the December
slot, on his go. From `feature/hero-button-band` (`41ae5aa`, `9e23798`, `f3b2e78`, `476ad8d`, `87a2054`, `e305d1f`,
`3f81bce`, `adb0f95`). The why is in `decisions.md` (2026-12-14, late evening and night).

- **Live:** https://sansara-media.com, Netlify deploy `6b20432d6c87da388c20db92`. **Code:** `main` = `0cd60eb`, tag
  `release-2026-12-14c`.
- **The film** is the SDR upload again (`vMArDFz46p8`): the HDR one turned grey, with the lamp's glare, on screens
  without HDR.
- **/client-loop/ order:** "So you're building me a website?" sits with the honest answers, near the bottom.
- **The testimonials** each carry one line on who the client is (/system/ and /client-loop/).
- **The bars:** "We shape your offer and *optimize it for your funnel.*", the note "for your clients", the bars follow
  the scroll (`sy-match.js`); no line under them.
- **Your part:** the steps say where the funnel is decided (week 1), approved and built (weeks 2–3) and tested and
  handed over (week 4); each card ends on a "You get" strip, the three strips in line (CSS subgrid).
- **The after-launch promise** is an honest answer: "What if something goes wrong after launch? Am I on my own?"
- **The close:** "We only open 5 spots a month." under the button (the VSL's words; Miguel: a real limit).
- **The pen** under the headings stays under its words when the page above grows (it was left 130 px above them).
- **Not changed:** the subtitle (a new one was built for an hour by mistake and put back before the upload).
- **Not in this release:** the monthly consultancy and pocket pages (untracked, another session).
- **Checked before** (localhost and a worktree of `develop` at `0cd60eb`): `npm run verify` ok; production build, 15
  pages, no `/lab/`, `/consulting/monthly/` or `/pocket/`; every page at 1366 and 390 px; the form with the POST
  intercepted; the hero's "Book your free call" opens the calendar directly, "Talk to us" opens the form and its
  "book directly" link the calendar (1366 and 390); the game's six sortings; the bars at five scroll points; the
  film's events; the pen after a 130 px shift. An independent review (code, words, layout, each finding re-checked):
  no blocker; findings below. Kowalski and Impeccable were not run on this round.
- **Checked after:** the live landing serves the new lines, `sy-match.js` and the pen fix; /, /system/, /client-loop/
  200, `/lab/`, `/consulting/monthly/`, `/pocket/` 404; every page at 1366 and 390 px; the live form with the POST
  intercepted; the booking doors at both widths; the game, the bars, the film's events and the pen on the live page.
  No test lead was sent for real.
- **Known:** Chrissy has not seen today's changes; a third upload in one month is an exception to the calendar, on
  Miguel's go.
- **Open:** /system/'s scroll pop-up throws and never opens since the second upload (`lead.js:236` calls
  `hasAttribute` on a plain object; one-line fix on `feature/hero-button-band`); the review's questions for Miguel
  (Alice's "from scratch" next to "Probably not for you if… no offer people have paid for", "the pages" in step 2 next
  to "One sales page" in the price list, step 1's strip repeating the bullet above it); support tickets three or five;
  step 1 wording A or B.

## 2026-12-14, second upload

Miguel, the same evening: "ok to build and deploy". A second production upload in the December slot, on his go, with
what he asked for after the first one. From `feature/hero-button-band` (`e2e9aa5`, `a64469e`, `d28345f`, `f6c3c55`,
`fb38e7d`, `0a16ccc`). The why is in `decisions.md` (2026-12-14, evening).

- **Live:** https://sansara-media.com, Netlify deploy `6b2030c824adcfd71c9520bc`. **Code:** `main` = `7537f86`, tag
  `release-2026-12-14b`.
- **/client-loop/, the subtitle:** "We engineer a system around your offer, connected to your traffic source and
  tools, made so clear that even someone who's never heard of you can't find a reason not to buy or book your
  service." "Without losing control." is out.
- **The balance for a reader who already sells** (/system/ and /client-loop/): six lines stop giving a verdict on
  her business (after the game, the Starter's intro and first outcome, one new line in "This is for you if…", the
  call's headline, the close). The loss language about the risk of buying stays.
- **The card game:** the question is "What have you tried *until now?*"; five card titles lose their struggle
  words; when the table is clear, one line reads the boxes (mostly works: about scale; mostly didn't work: who this
  is for; mostly never tried: a clean start; a tie: mixed). `TriedTableCleared` carries `result`.
- **The film's events:** `VslPlay` on the first play, `VslProgress` at 25, 50, 75 and 95 % (`vsl.js`), next to
  `ViewContent` at 15 s. For audiences and insight; ads stay optimised for Lead or a booking.
- **Not in this release:** the monthly consultancy page (/consulting/monthly/).
- **Checked before** (worktree of `develop` at `7537f86`, pages on localhost): `npm run verify` ok; production
  build, 15 pages, no `/lab/`, no `/consulting/monthly/`; every page at 1366 and 390 px; the game's result with six
  sortings at both widths; the form end to end with the POST intercepted; play sends `VslPlay` and `ViewContent`;
  Impeccable's detector on /client-loop/ and /system/: advisory notes only, one new (a single last word in the
  Starter's intro), fixed. Kowalski was not run.
- **Checked after:** the live landing serves the new lines and scripts; /, /system/, /es/sistema/ 200, `/lab/` and
  `/consulting/monthly/` 404; every page at 1366 and 390 px on the live site; the live form with the POST
  intercepted; the game's result on a phone width, six sortings; the film plays and sends its events. No test lead
  was sent for real. The other pages' HTML differs from the build only in Netlify's own form markup.
- **Known:** Chrissy has not seen the new subtitle, the six lines or the game's new words; the four result lines are
  ours; a second upload in one month is an exception to the calendar, on Miguel's go.
- **Open:** the subtitle's next version (his candidates of the evening, undecided); the followers answer ("not a
  single sale") needs his facts; "Spent plenty of money on an agency or ads" is the owner's to change; the film on
  the page is the HDR upload, and Miguel finds the SDR one better ("without the light glare"); the open items of
  the first upload, below.

## 2026-12-14

Miguel: "Primero de todo, despliega la página web con el vídeo [VSL] … Desplégalo", the December release, a day ahead
of the calendar. From `feature/hero-button-band` (`81e9c7e`, `b7a56ad`, merged with `develop` in `c4b8a01`). The why
is in `decisions.md` (2026-12-10 to 2026-12-14).

- **Live:** https://sansara-media.com, Netlify deploy `6b1ff6f3ab7bf8fb032eff0a`. **Code:** `main` = `225fd81`, tag
  `release-2026-12-14`.
- **/client-loop/, the top is the video** (`## Vsltop` in its `copy.md`, the `sy-vtop` branch of
  `_partials/system-body.html`, rules at the end of `system.css`):
  - title "The sales funnel your coaching business needs, live *in 4 weeks.*", subtitle "**Without losing control.**
    Your offer, made so clear that even someone who's never heard of you can't find a reason not to buy or book your
    service." (Miguel's words);
  - the film (YouTube, unlisted, `wjbboXqWhq8`) with the label "1 · Start here: Watch the video (7 min)"; nothing from
    YouTube loads before the tap, then the player comes from youtube-nocookie.com; the Pixel gets `ViewContent` after
    15 s of watching;
  - button "2 Book your free call" opens the calendar pop-up directly (`data-book-direct`; a booking sends `Lead` and
    `Schedule` with `content_category` "hero: book directly"); under it "Have a question first? Write to us." opens the
    form. Every other button on the page still opens the form.
- **The System pages' words** (/system/ and /client-loop/, Miguel's decisions of 2026-12-14): two strategy calls with
  both founders; five support tickets, no period named; "four weeks" in the steps and the FAQ; "we write the copy from
  what you fill in"; the audience answer names the traffic sources and says bringing the people is a separate step;
  "Do I need ads for this to work?" is out; week notes on the timeline. Chrissy's /system/ hero is unchanged ("live in
  under 4 weeks").
- **The lead pop-up:** the 2026-11-10 form, merged with this branch; the cursor now starts in the name field (it
  started in the bots' trap field since 27 Sep); the booking pop-up remembers which door opened it.
- **Not in this release:** the monthly consultancy page (/consulting/monthly/, "in your pocket"). Miguel: "Do not
  deploy the consulting." Its files stay uncommitted in the `website-calendly` worktree.
- **Checked before** (worktree of `develop` at `225fd81`): `npm run verify` ok; `CONTEXT=production npm run build`,
  15 pages, no `/lab/`, no `/consulting/monthly/`; every page at 1366 and 390 px (no JS errors, broken images, sideways
  scroll or PENDING); on a draft deploy (`6b1ff5f1800440f320ae8e7f`): the CSP lets YouTube and Calendly through, the
  hero button opens the calendar, the question link opens the form with the cursor in the name, play loads the film;
  the form end to end with the POST intercepted (`source`, `utm_*`, `fbclid`, `channel`, `website`, WhatsApp with the
  country code, `bot-field` empty).
- **Checked after:** /, /client-loop/, /system/, /es/sistema/, /about/, /services/ and /privacy/ answer 200, `/lab/`
  and `/consulting/monthly/` 404; the landing serves the new title, the question link and the film's id; on the live
  page the hero button opens the calendar, the question link opens the form ("Send, we'll reply today"), play starts
  the film, no errors; every page at 1366 and 390 px again on the live site; the live form end to end with the POST
  intercepted (WhatsApp channel, `source` "header on /client-loop/", `bot-field` empty, finish screen). No test lead
  was sent for real.
- **Known**, accepted by Miguel before the go: Chrissy had not seen the new title; the permissions of Alice and the
  two clients shown in the film are not on file; /privacy/ still says "Coming soon" and does not name YouTube; the
  December slot was used a day early. A headless test browser stops any YouTube video at about 45 s (also other
  people's videos), so the 25 to 95 % marks were checked with a simulated player.
- **Open:** Miguel's go for the video events (above); a test lead with the owner's OK; /system/ says "under 4 weeks",
  the landing "in 4 weeks"; a line for people who already sell and want to scale (words not settled); the pen
  underline crosses the second line of the FAQ and closing headlines on phones; `loop.sansara-media.com` still points
  at the old host (see 2026-10-22c); the SDR test upload and a duplicate HDR draft on YouTube wait for Miguel's OK to
  delete.

## 2026-11-10

Owner: "Deploy.", a third release in November, outside the calendar, at her explicit request. From `feature/lead-24h`
(14 commits, 2026-11-10). The why is on Confluence, "Web · Decision · Lead form: leave your details, same-day reply
(2026-11-10)", and in `decisions.md` (2026-11-10). It also carries the work that waited since 2026-11-07 (`57df3b9`:
the handwritten note over the founders' photo gone, the price card says only "You keep the funnel.").

- **Live:** https://sansara-media.com, Netlify deploy `6af39615d856c47a97a41632`. **Code:** `main` = `develop` = `f924a1e`,
  tag `release-2026-11-10`.
- **The lead pop-up** (every page, English and Spanish):
  - every call button opens the form; on /client-loop/ too (`data-lead-calendar` off `<body>`, with a note to put it back);
    Calendly is the line under the form, "Book an appointment directly" (Pixel `BookingClick`);
  - kicker "Same-day reply", title "Talk to *us*", intro "Leave your details and we'll come back to you on the same working
    day. If you prefer, book an appointment directly with the link at the bottom.", a trust line with a green dot "Most
    people hear from us in less than an hour." (`reply_time`, `.lead-reply`);
  - step 2 starts with "How should we get back to you?" (Email | WhatsApp, `channel`); the chosen channel's field is
    required and the other optional, the "(optional)" marks follow (`syncChannel` in `lead.js`); without JavaScript the
    email stays required;
  - new optional "Website or Instagram" (`website`); the note shows directly, optional (no "+ Add a note" link); the
    testimonial and the "Prefer WhatsApp? Message us" line are off (the markup is commented, the copy keys stay);
  - button "Send, we'll reply today" (`submit`, and `hero.lead_submit` on the System pages); finish screen "Thank you.
    We'll come back to you within the working day." with the calendar as the second option; privacy line "We only use
    your details to get back to you."
- **Fixed on the way:** the channel fieldset (radios, no `.field-error`) broke the form's field check at submit time, and
  the form then posted natively without validation; `check()` now skips a field with nothing to check. The contact
  fields' own messages ("Please give us your email/WhatsApp number…") are used when required and empty.
- **Checked before** (worktree of `develop` at `f924a1e`): `npm run verify` ok; `CONTEXT=production npm run build` without
  the lab (15 pages); every page at 1366 and 390 px (no JS errors, broken images, sideways scroll or PENDING); the form
  end to end with the POST intercepted on /client-loop/ (email), /system/ (WhatsApp, +44 7700 900110 joined from the
  country code) and /es/sistema/ (email): `channel`, `website`, `message`, `interest`, `source`, `utm_source` and
  `fbclid` carried, the finish screen with the Calendly link filled in; the WhatsApp-chosen path with an empty number
  shows its own message and does not post.
- **Checked after:** /client-loop/, /system/, / and /es/sistema/ serve the new pop-up (kicker, button), `lead.js` has
  `syncChannel`, `site.css` has `.lead-channel`, the 2026-11-07 note is gone, `/lab/` is 404. A test lead ("TEST Claude
  2026-11-10 (borrar)", +44 7700 900110, channel WhatsApp, website instagram.com/test-claude) went through the live form
  (POST 200, finish screen); Netlify's `lead` form shows the new fields `channel` and `website` and its last submission
  at 22:11 UTC.
- **Known:** the CRM does not show `channel` and `website` yet (they are in the Netlify submission and its notification);
  the owner's 2026-11-07 decision "phone required on /client-loop/" is superseded: the number is required only when
  WhatsApp is the chosen channel.
- **Open:** delete the test lead in the CRM; Meta: a new ad set with "Contact us" and the same promise, €50/day for 7 days,
  and an instant-form ad set in parallel (the Pixel's `Lead` now fires on send, not on booking); CRM: show the two new
  fields; Make: an optional first-person acknowledgement email on website leads; Netlify form notification to the
  owner's email (today the website leads send no email: Make's email is only for the Meta forms).

## 2026-11-07

Owner: "update now and release the landing page on Netlify", a second release in November, outside the calendar, at
her explicit request. From `feature/hero-button-band`. The why is in `decisions.md` (2026-11-05 to 2026-11-07).

- **Live:** https://sansara-media.com, Netlify deploy `6aeed35c219f1860b43cb139`. **Code:** `main` = `53a528d`,
  tag `release-2026-11-07`.
- **Checked before** (clean worktree of `develop` at `53a528d`): `npm run verify` ok; `CONTEXT=production npm run build`
  without the lab; every built page at 1366 and 390 px (no JS errors, no broken images, no sideways scroll, no
  PENDING; the only console line is Calendly's `requestStorageAccess` notice on /client-loop/); the /system/ form up
  to its POST (intercepted; utm_* and fbclid carried, interest "The System"); a tried card with click and Space; the
  /client-loop/ booking pop-up opens.
- **Checked after:** /system/ and /client-loop/ serve the new hero, the new note and the Loop Starter, not the old
  hero; the new `system.css` is live; `/`, `/about/`, `/contact/thanks/` answer 200, `/lab/` and `/docs/` 404. No real
  test lead: the form, `lead.js`, the booking pop-up and the CRM intake did not change since 2026-11-03.

System pages (`/system/`, `/client-loop/`):

- the hero from the owner's /system/ spec: "For coaches, therapists and course creators who already have paying
  clients", "The one sales funnel your coaching business *actually needs.*", "Done with you, live in under 4 weeks";
  nothing under the button; the call button flat ink without the arrow;
- the handwritten note over the founders' photo says "building your sales funnel, so you don't have to", bigger and
  with a soft cream glow so it reads on the photo (owner, 2026-11-07: "barely visible");
- "This works for" band under the hero (agencies, consultants, coaching programmes, high-ticket offers, B2B lead
  generation, coaches with many offers, anyone burned by a funnel before);
- "What have you already tried?" with ten cards, a line under each once ticked, and a plain call to click;
- the Loop Starter offer: five outcomes, the price card from €2,500, what's included in four lists, "You carry none of
  the risk", not included, "Do I need ads?".

Known and open:
- three wordings in the tried band ("Ran ads, on and off", "Hired different people over the years", "Had a funnel that
  used to work") are ours, for the owner to confirm;
- "Done with you" in the hero and offer, "Done for you" still in the founders' values and the FAQ;
- the hero's "for coaches, therapists and course creators" against the broader "This works for" band.

## 2026-11-03

Owner: "go ahead and do the release", ahead of the 2026-11-16 slot (it takes that slot). From `feature/hero-declutter`
and `feature/calendly-warmup`. The why is in `decisions.md` (2026-11-02 and 2026-11-03).

- **Live:** https://sansara-media.com, Netlify deploy `6ae9f7b344511e655456c5fb`. **Code:** `main` = `c93a91b`,
  tag `release-2026-11-03`.
- **Checked after:** `/`, `/system/`, `/client-loop/`, `/es/sistema/`, `/about/`, `/services/`, `/privacy/` answer 200,
  `/lab/` 404; the CSP header carries calendly.com; on the live site, tracking blocked: every page at 1366 and 390 px
  (no JS errors, no broken images, no sideways scroll, no PENDING), the tried band on the three System pages with its
  ticking, the /system/ form up to its POST (answered by the test, utm and fbclid carried), and every booking pop-up
  check above (built hidden after a scroll, opens in 0.4–0.5 s once built, our loading state and WhatsApp when Calendly
  is slow, the form when it is blocked). No real test lead was sent: the form and the CRM intake did not change.
- **Measured on the live site** (phone, 4x slower CPU, cold cache, single runs): from tap to days, reading 30 s first,
  10.9 s on 4G and 13.7 s on slow 4G (before: 24–26 s and 31–35 s); reading 8 s first, no gain (26.8 s and 36.3 s).
  The hidden calendar only started about 20 s after the page began loading, because the warm-up waits for the page's
  `load` event before it even listens for a scroll or a touch. **Follow-up** (backlog): listen at once, keep only the
  4 s fallback after `load`.

System pages (`/system/`, `/client-loop/`, `/es/sistema/`):

- a calmer hero with both founders ("Hi, we're Miguel and Chrissy."), no tech line, no how-it-works link;
- "What have you already tried?" in the place of "The real problem": eight cards the reader can tick, "It doesn't
  matter", three ways to start (decisions.md, 2026-11-02);
- on /client-loop/, **the booking calendar is built ahead of the tap**, hidden, once the visitor stays (scroll, touch,
  key or 4 s), with our own "Loading the calendar…" until the days are in and WhatsApp offered after 8 s
  (decisions.md, 2026-11-03). Measured (phone, 4x slower CPU, cold cache): 24–26 s on 4G and 31–35 s on slow 4G from
  tap to days before; after, reading 30 s first, 4.5 s and 12 s;
- checked locally on 2026-11-02 and 03: `npm run verify`; `CONTEXT=production npm run build` without the lab; every page
  at 1366 and 390 px (no JS errors, no broken images, no sideways scroll, no visible PENDING); ticking by mouse, touch
  and keyboard; the /system/ form with its POST answered locally (utm and fbclid carried); the booking pop-up on a
  phone and a desktop (built hidden after a scroll, never reached by a tap or Tab, opens at once, closes inert, reopens
  the same calendar; slow Calendly shows our loading state and WhatsApp at 8 s; Calendly blocked opens the form); the
  three System pages with netlify.toml's CSP enforced (no violations). No Netlify draft (the owner: don't deploy yet).
  Not yet: the owner's look on a real phone; the line under each way to start.

## 2026-10-29

Owner: "deploy, we will try", outside the calendar. **Book straight on Calendly on /client-loop/** (the ad landing),
from `feature/calendly-direct`. The why is in `decisions.md` (2026-10-29).

- **Live:** https://sansara-media.com, Netlify deploy `6ae37e7ea82fd2603dad43d8`. **Code:** `main` = `develop` = `fb84c6a`,
  tag `release-2026-10-29`.
- **Why:** one form submission since 16 Oct; four Contact events (WhatsApp taps) and no messages. Dom (13 Oct) came
  through the form, then WhatsApp.
- **Changes on /client-loop/ only** (/system/ and /es/sistema/ keep "Talk to us" and the form):
  - every call button (header, hero, price, "Just ask", free call, closing band, floating button) says **Book your free
    call** and opens our own booking pop-up: Chrissy laughing, "Pick a time for your *free call*", "30 minutes, free.
    An info call, not a sales call.", Calendly inside (`hide_event_type_details=1`), "Questions first? Write to us on
    WhatsApp" under it; the same line under the hero and closing buttons;
  - the scroll pop-up is off; if Calendly can't load, the form opens;
  - utm_source, utm_campaign and utm_content go to Calendly as UTM.
- **Pixel on /client-loop/:** `LoopCheckStarted` when the pop-up opens (content_name = the button); **`Lead` and
  `Schedule` only when Calendly reports a booking** (`calendly.event_scheduled`, content_name "calendly booking", once
  per booking); `Contact` on the WhatsApp line ("booking page"). Other pages unchanged (`Lead` when the form is sent).
- **CSP:** assets.calendly.com (script, style, images), calendly.com (frames), and the Meta gateway's Google Cloud host
  `vwdb33u4tj1q.cloud.run` from the Pixel config, which the policy had been blocking on every page.
- **Checked before:** `npm run verify`; production build without the lab; local tests at 390 and 1366 px (no JS errors,
  no sideways scroll, the booking message simulated: Lead + Schedule once, a message from another origin ignored); two
  Netlify drafts with the real Pixel, its requests recorded and stopped before Meta (PageView, LoopCheckStarted, no Lead
  on opening; no CSP errors); the /system/ form with its POST answered locally (Calendly opens with name and email).
- **Checked after:** `/`, `/client-loop/`, `/system/`, `/es/sistema/` answer 200, `/lab/` 404; the landing has the
  pop-up and the new buttons, /system/ doesn't; the CSP header carries calendly.com and the gateway host; on the live
  landing the Pixel sends PageView and LoopCheckStarted (hero), with no CSP errors; the pop-up opens with the calendar on
  phone and desktop; the /system/ form as before. No real test lead was sent through the form.
- **A real booking:** Calendly refuses bookings from an automated browser ("This booking cannot be completed. For
  security reasons…"), so `Lead` + `Schedule` after a booking was first tested with a simulated message only. On
  2026-10-29 the owner booked once on the live page and saw both events arrive in Events Manager (her test booking).
- **Open:** Calendly's colours (likely a paid plan); the website/social question in Calendly could be optional.

## 2026-10-26

Owner: "now deploy", outside the calendar. **The human look on the System pages** (`/system/`, `/client-loop/`,
`/es/sistema/`; they share one body), from `feat/human-look`. The why, decision by decision, is in `decisions.md`
(2026-10-26).

- **Live:** https://sansara-media.com, Netlify deploy `6adfaafa5450e232331df6a9`. **Code:** `main` = `develop` = `d3c43a1`,
  tag `release-2026-10-26`.

- **Why:** leads stopped after 15 Oct and the page read as generated. The owner compared it with
  funnelarchitektinnen.de ("make it look less AI and more like them"), and the film had no viewers.
- **References checked:**
  - funnelarchitektinnen.de/funnelmentoring-erstgespraech: the hero photo of the people behind it, handwritten
    notes, crossed-out advice, "things people say" answered, the numbered method chart ("Unsere Methode"),
    "an info call, not a sales call";
  - the top-5 competitor research of 2026-10-25 (productised offers that show a price);
  - Meta Pixel data from 22 to 26 Oct: about 470 page views, and the film's 15 s `ViewContent` only 4 times, all on
    22 Oct right after release, none after;
  - Hotjar (Contentsquare) sessions: text masked, nothing usable yet;
  - the lab concept `/lab/client-loop-human/`.
- **Changes:**
  - **Hero:** a bright real photo of Chrissy on the phone at her laptop; "Hi, I'm Chrissy."; three checks; "An info
    call, not a sales call."; "For coaches and business owners with paying clients"; the moving band of services under
    it, fading into the page.
  - **How it works** = our method: the free call, two strategy calls, we build and you review, closing call and
    handover. Drawn as a chart with new icons.
  - **Price section, Sansara Loop Starter, €2,500:**
    - everything included, as icon cards;
    - "Flexible payment. Ask us how.";
    - "There's much more we can do… Just ask";
    - support tickets valid for 3 months.
  - **Removed:** the film (VSL), "Imagine instead", the tiles, "Two Loops, for example", the dashboard photo, "A real business", "Meet the
    founders", and the "Why a loop" intro. Their copy stays in `copy.md`.
  - **Style:** headings in heavy Hanken with the italic phrase underlined by the pen; handwritten labels (Caveat,
    a brand font now, `--font-hand`); the client messages taped on; the objections boxed with an "Honest answer"
    sticker; Chrissy laughing beside the call button and in the "Talk to us" form (every page).
- **Pixel:** `PageView`, `LoopCheckStarted` (every button, `content_name` = where: header, hero, price, price: more,
  free call, closing band, floating button), `LeadFormStarted`, `Lead`, `Contact` and `BookingClick` are unchanged and
  were checked on all three pages. The film's `ViewContent` (`system film 15s`) no longer fires, because the film is
  gone. Hotjar's form steps on `/client-loop/` are unchanged.
  - **Extras:** "Ad management, lead generation, automations, email and WhatsApp follow-up, your own CRM: we do those
    too. Just ask" (no prices on the page).
- **Checked before:** `npm run verify`; production build from a clean worktree of `develop`, no lab; all 15 pages at 1366
  and 390 px (no JS errors, broken images, sideways scroll or visible PENDING); the two-step form test against the build
  (57 checks); the Pixel on every button of the three System pages (22 buttons, `LoopCheckStarted` with its source).
- **Checked after:** `/client-loop/`, `/system/`, `/es/sistema/` and `/` answer 200 with the new content ("Hi, I'm
  Chrissy", "Sansara Loop Starter", "Ad management"; "Hola, soy Chrissy", "Gestión de anuncios"), no film; `/lab/` is 404;
  the hero photo and the Caveat font load; Contentsquare loads; no JS or CSP errors and no sideways scroll on phone and
  desktop. A test lead ("TEST Claude 2026-10-26 (borrar)", +44 7700 900526, test@example.com) went through the
  `/client-loop/` form: 200, the Calendly button showed, the number arrived in international form with source "hero on
  /client-loop/". Netlify filed it as spam; marked "not spam" by hand.
- **Open:**
  - the scroll pop-up: off, or once and later (no real lead has come through it; it came in on 19 Oct and no lead has
    arrived since). The floating button and the closing band stay: the header does not follow the page, and a real
    lead (4 Oct) came from the closing band;
  - hero and objection copy that promise more than the Loop Starter;
  - payment terms behind "Flexible payment";
  - delete the CRM test leads marked "(borrar)";
  - if a Meta campaign or audience uses the film's `ViewContent`, switch it to `LoopCheckStarted`.

## 2026-10-25

Owner: "what can we do to increase the probability that people complete the form… do all of this, including
Hotjar", the steps "for the Client Loop only", then the hero ("we could be a bit more specific… option B") and
"publish".

- **Live:** https://sansara-media.com, Netlify deploy `6ade38a221bea3fc1d62b03a`. **Code:** `main` = `develop` =
  `d768008` (merge of `fix/form-friction`), tag `release-2026-10-25`.
- **The contact form in two steps:** the name first with "Next" (Enter too), then the rest under it. Email required,
  WhatsApp optional with a country code beside it (guessed from the browser's language; a local number is sent in
  international form). "What are you interested in?" hidden on the System pages, the note behind a link. The button
  repeats the page's promise ("Get my free assessment" / "Quiero mi evaluación gratis"). A business coach's words
  beside it (shortened with "(…)", "based on a client's message"). "Prefer WhatsApp? Message us" (Pixel `Contact`).
  New intro ("We need your contact details to send you the call invite…") and privacy line ("We only use your details
  for your call…") in place of the required box. Chris's photo is a small portrait beside the title on a phone.
- **Hotjar (Contentsquare):** loads from `assets/cs.js`, off on a local copy; on `/client-loop/` the form's steps are
  page events (opened, started typing, step 2, blocked by <field>, sent, calendar, WhatsApp, closed).
- **Pixel:** off on a local copy (localhost, 127.x, 192.168.x).
- **Hero of The System:** "We build your lead generation, landing pages, payments and bookings for you. As one
  connected system, or piece by piece." / "Te montamos la captación, las landing pages, los cobros y las reservas.
  Como un sistema conectado, o pieza a pieza."; the line under it without "Done for you".
- **Checked:** `npm run verify`; production build without the lab; 15 pages at 1366 and 390 px; the form against the
  build (57 checks: both steps, Enter, empty name and missing email blocked, numbers from UK, ES, DE, NL, Pixel steps,
  Calendly, no JS errors); no request to Meta or Contentsquare from a local copy. After the deploy: the new hero and
  form markup on `/client-loop/`, `/system/`, `/es/sistema/`; Contentsquare loads, records and receives the page events
  on `/client-loop/`; a test lead ("TEST Claude 2026-10-25 (borrar)", +44 7700 900525, test@example.com) reached the
  `lead` form with the number in international form; Netlify filed it as spam, marked "not spam" by hand.
- **Open:** delete the CRM test leads marked "(borrar)"; in Contentsquare add `sansara-media.com` to the project,
  unmask text and media, check the 15 % recording quota (trial ends in 9 days); cookie consent banner.

## 2026-10-23b

- **Live:** https://sansara-media.com, Netlify deploy `6adb4723adce73558f3fd941`. **Code:** `main` = `develop` = `f712c6a`
  (merge of `fix/free-assessment`), tag `release-2026-10-23b`.
- **The hero's small line under "Talk to us"** (owner: "talk to us and get your free assessment, is that bad or lying?",
  then "deploy already"): "Get a free assessment: on a 30-minute call we look at where you're losing clients and what to
  fix first." / "Llévate una evaluación gratis: en una llamada de 30 minutos vemos dónde pierdes clientes y qué arreglar
  primero." The assessment is the call; no written report is promised. Copy only.
- **Checked:** `npm run verify`; production build without the lab; 15 pages at 1366 and 390 px; the form test against the
  build (36 checks); after the deploy the line is live on `/client-loop/`, `/system/` and `/es/sistema/`.

## 2026-10-23

Owner: "talk to us means that they can send us a message, and free call means that they need to show up… then go ahead
… and deploy Netlify once you have done these changes".

- **Live:** https://sansara-media.com, Netlify deploy `6adb45ce560ac3cef1eeab74` (manual upload of the production build).
- **Code:** `main` = `develop` = `2f83938` (merge of `fix/talk-to-us`), tag `release-2026-10-23`.
- **Call buttons say what they open:** **Talk to us** / **Háblanos** on the hero, the closing band, the landing header,
  the site header and the home hero; the hero's small line "Free, no commitment. Book a 30-minute call if you like." /
  "Gratis y sin compromiso. Si quieres, reserva una llamada de 30 minutos." The call section keeps **Book a free call** /
  **Reserva tu llamada gratis**. Copy only, no code.
- **Checked:** `npm run verify`; production build without the lab; the 15 pages at 1366 and 390 px; the form test against
  the build (36 checks). After the deploy: `/client-loop/`, `/system/`, `/es/sistema/` and `/` serve the new words and none
  of the old, `/lab/` is 404. No test lead: the form is unchanged since 2026-10-22e, which was tested live.
- **Open:** the ad text still says "Book your free call" (change it in Ads Manager to match); the items open in
  2026-10-22e.

## 2026-10-22e, hotfix

Owner: no leads since 15 October. The three real leads (4, 13 and 14 October) came from Meta ads to `/client-loop/` and
opened the short form straight away; since then the ads pointed to `/system/` and, from 19 October, every call button
opened the Client Loop Check first. Owner: "revertir el quiz y pasar al formulario simplemente con el enlace de Calendly".

- **Live:** https://sansara-media.com, Netlify deploy `6ada7947f49fa34814f00ebd` (manual upload of the production build).
- **Code:** `main` = `develop` = `25152a6` (merge of `fix/form-first`), tag `release-2026-10-22e`.
- **The form first again:** the call buttons on Home, The System and `/client-loop/` open the short contact pop-up, then
  "Book your call" opens Calendly with name and email filled in. The Check is off (its files stay; each page notes how to
  bring it back).
- **Scroll pop-up** kept, now opening the contact pop-up, on Home, The System, `/client-loop/` and `/es/sistema/`.
- **Contact pop-up:** Chris's photo (top on a phone, beside the form from 760 px) and an optional field "Tell us about your
  case and we'll look into it" / "Cuéntanos tu caso y lo analizaremos" (`message`).
- **Pixel:** `LoopCheckStarted` (custom) when a call button opens the form (not the scroll pop-up), `LeadFormStarted`
  (custom) on the first keystroke, then `Lead` on sending, as before.
- **The System's copy** no longer mentions the two-minute check.
- **Checked:** `npm run verify`; production build without the lab; the 15 pages of the build at 1366 and 390 px (no JS
  errors, broken images, sideways scroll or visible PENDING); the form on `/client-loop/`, `/system/`, `/` and
  `/es/sistema/` against the build (button and scroll open it, `message`, `utm_source` and `fbclid` sent, Calendly after
  sending, Pixel events, no pop-up after sending: 36 checks). After the deploy: the four pages serve the new markup,
  `/lab/` is 404, and a test lead ("TEST Claude 2026-10-22e (borrar)", +44 7700 900422) reached the `lead` form.
- **Known:** Netlify's spam filter put that test lead in spam, as it did the earlier test; it was marked "not spam" by
  hand. Spam never reaches the CRM: check Forms → `lead` → Spam submissions weekly. The CRM doesn't store `message` yet.
- **Open:** delete the CRM test leads marked "(borrar)"; Calendly's confirmation redirect to `/book-a-call/thanks/` (for
  `Schedule`); `loop.sansara-media.com` points at the old host (certificate error), fix its DNS or drop it; cookie consent
  banner for the Pixel and Contentsquare.

## 2026-10-22d

Owner: "olvidaste actualizar los botones… 2 min check before the call not 5", and the pop-up said "free assessment".

- **Live:** Netlify deploy `6ad9cf82cfa498c990ef536c`. **Code:** `main` = `f051344`, tag `release-2026-10-22d`.
- English System pages and the landing: the hero and closing buttons and the landing header say "I want my free call";
  the check is two minutes (hero note, call section, the Check's intro "A few questions, two minutes"); the scroll
  pop-up's first line is "Get your free call: two minutes first" instead of "Take your free assessment".
- **Checked:** verify; production build from a clean worktree; every page on desktop and phone clean; live: the
  buttons, no "five-minute" left, the Check's texts served.

## 2026-10-22c

At the owner's request ("after that i think we can deploy"), the same day: the System pages' new hero and client chats.

- **Live:** Netlify deploy `6ad9ce1af3434d0cc631c84a`. **Code:** `main` = `356859e`, tag `release-2026-10-22c`.
- **Hero** (`/system/`, `/es/sistema/`, `/client-loop/`): "Turn strangers into clients *who keep coming back*" / "Convierte
  desconocidos en clientes *que vuelven*", for practitioners who already have paying clients; more than a sales funnel
  (it keeps going after the sale); done for you, at a fixed price per package. The second button ("See how it works")
  goes to the film. Under the buttons, a moving band with the ten parts of the Loop, "WhatsApp compatible" among them
  with the site's chat icon. The infinity loop is gone: the art is the system map's four illustrations (Spanish ones on
  the Spanish page), clockwise round a flowing orange line.
- **Client words as WhatsApp chats**, side by side under "What our clients write to us": the therapist (Vero and Rafa,
  English reordered and translated, Spanish reworded and marked "based on") and a business coach ("based on a client's
  message"; channel and exact wording not confirmed). No platform logos (Meta's rules); WhatsApp's colours as tokens.
- **Checked:** `npm run verify`; production build from a clean worktree (15 pages, no lab); every page on desktop and
  phone clean; the lead form end to end with the POST intercepted. After the deploy: the three pages serve the new hero,
  the stages, both chats, the band and the film; the stage images answer 200; `/lab/` is 404. The film's 15 s
  `ViewContent` was checked on the live site (intercepted): fires on `/es/sistema/` (es) and `/client-loop/` (en).
- **Open:** both clients' permission to publish their words; confirm whether the coach's message came by WhatsApp and
  in those words (then the chat can say "WhatsApp" and drop "based on"). On a 1366x900 laptop the band sits just under
  the fold.

## 2026-10-22 and 2026-10-22b

At the owner's request ("Publish now", then "correct that, and then deploy"), outside the calendar: the explainer
film on the System pages.

- **Live:** Netlify deploys `6ad94e55b47af1d6a877b6d4` (`13ced81`, tag `release-2026-10-22`) and
  `6ad94fdd4738d799fb8a8601` (`942c53c`, tag `release-2026-10-22b`).
- **The Client Loop film** right under the hero of `/system/` (English, Chris's voice and captions),
  `/es/sistema/` (Spanish, captions) and `/client-loop/` (they share the body): 16:9 on every screen, a poster of the
  full map, `preload="none"` (nothing downloads until play), 6.5 MB per film. Above it: "Already have something
  running? You don't have to start from scratch…", then what the Loop is (a complete sales funnel that doesn't stop
  at the booking). Below it: "Working with us doesn't mean fixing everything at once…". On phones, a note to turn the
  phone sideways.
- **Pixel:** a standard `ViewContent` (`content_name: system film 15s`, `content_category` = en/es) after 15 s of real
  watching (seeking ahead doesn't count), once per page view.
- **Dev server** (`scripts/serve.mjs`, not deployed): serves video as `video/mp4` with byte ranges; without them the
  lab's English film played silent.
- **Checked:** `npm run verify`; production build from a clean worktree of `develop` (15 pages, no lab); every page on
  desktop (1366) and phone (390): no JS errors, broken images, sideways scroll or PENDING, no mp4 requested before
  play; the film plays with sound; the 15 s event fires (and doesn't when seeking); the Spanish page has no English
  Check pop-up; the lead form end to end with the POST intercepted. After the deploy: the three pages serve the film
  and the new line, the videos answer with byte ranges (206), `/lab/` is 404, and one real test lead through
  `/es/sistema/` ("TEST Claude 2026-10-22 (borrar)", +44 7700 900422) reached the success screen and Calendly.
- **Open:** delete that test lead in the CRM; Netlify bandwidth: each full play is 6.5 MB (about 150 plays per GB,
  20 credits per GB).

## 2026-10-19, hotfix

Owner: "Meta me está bloqueando la página web porque dice que falta eso" (Sharing Debugger: missing `og:url`, `fb:app_id`).

- **Live:** Netlify deploy `6ad63f86cb2d7da0003e9fe0`. **Code:** `main` = `3856354`, tag `release-2026-10-19b`.
- `og:url` (the page's own address) and `og:site_name` on every page. `site.url` is now `https://sansara-media.com`, so the share image and the EN/ES hreflang links no longer point at the netlify.app address. `fb:app_id` left out: it is only for a Facebook developer app.
- **Checked:** `npm run verify`, production build without the lab; after the deploy, fetched as `facebookexternalhit`: `/`, `/system/`, `/client-loop/`, `/es/sistema/` answer 200 with `og:url`, `og:image` on sansara-media.com; `/lab/` is 404.
- **Open:** `loop.sansara-media.com` does not reach Netlify: its DNS is a CNAME to All-Inkl (`w0214780.kasserver.com`), HTTPS times out, and the Netlify site has no domain alias for it. Ads must not point there until it is fixed.

## 2026-10-19

At the owner's request ("Okay. Deploy."), outside the calendar: the Spanish System page and the Client Loop Check funnel.

- **Live:** Netlify deploy `6ad635c99d89886c09885c00`. **Code:** `main` = `35c0eca`, tag `release-2026-10-19`.
- **Spanish System page** at `/es/sistema/`: its own Spanish copy (not a translation), the slim landing shell, hreflang to `/system/`. The rest of the site stays in English.
- **The Client Loop Check** before the free call (Home, The System, `/client-loop/`): the call buttons open a short assessment first. Intro with Chris's photo (larger), "A few questions, five minutes", three steps (your biggest leak and one thing to do this week, your personal report written by us, you book your free call). The email step is sent as the `lead` form with `weakest`, `fit` and the answers in words, so it reaches the CRM like any lead.
- **Scroll pop-up:** scrolling opens the Check, centred, with "Take your free assessment": at about half the page, once more near the end after 45 seconds, never a third time in a visit, never once the Check is done.
- **Booking on Calendly** (`calendly.com/sansara-media/business-strategy-call`, name and email filled in) after the Check and after the contact pop-up, in English and Spanish; WhatsApp underneath for questions.
- **Icons** on The System's steps (the new Sansara icon set, `pages/_partials/loop-icons.html`).
- **Contentsquare (Hotjar)** tag `33cbc9dd983b3` on `/system/`, `/client-loop/` and `/es/sistema/`, with its domains in the CSP.
- **Pixel funnel:** `LoopCheckStarted` (custom), `Lead` on the email step, `BookingClick` (custom) on Calendly or `Contact` on WhatsApp, `Schedule` on `/book-a-call/thanks/`.
- **Checked:** `npm run verify`; production build without the lab; on the exact build: 17 pages on desktop (1366) and phone (390) clean; the full Check with the POST intercepted (all fields, `form-name=lead`, Calendly link with name and email, the returning screen, Pixel calls); the contact pop-up's finish screen in English and Spanish; the scroll pop-up's timing. After the deploy: pages respond, `/lab/` and internal docs are 404, Contentsquare loads on `/system/` and `/es/sistema/` with no CSP violations, and a test lead ("TEST Claude 2026-10-19 release (borrar)", +44 7700 900419) reached the `lead` form.
- **Note:** netlify-cli 27 runs `build.command` before a deploy; deploy the checked `dist/` with `--no-build`.
- **Open:** in Calendly, redirect the event's confirmation to `/book-a-call/thanks/` (otherwise `Schedule` never fires) and check the event is the free 30-minute call; delete the CRM test leads marked "(borrar)"; the Check in Spanish (later, owner); a cookie-consent banner for the Pixel and Contentsquare (GDPR); the CRM doesn't store `weakest`/`fit`/`answers` yet (they are in the Netlify submission and the email).

## 2026-10-17, evening

At the owner's request ("deploy to production and do it"), outside the calendar: The System's new story and the core values.

- **Live:** Netlify deploy `6ad3f607a857b5280a4a8f65`. **Code:** `main` = `151c744`, tag `release-2026-10-17b`.
- **The System** (and `/client-loop/`, same body):
  - The problem section challenges the advice coaches get: three "They tell you" myths (post every day, reply fast, run more ads) with what actually happens. The dark box ends with "Let us show you how easy this can be" and a "Keep reading" link.
  - Imagine instead: four flip cards, pain on the front, the ending on the back (a full calendar of the right people, leads who are ready, no-shows become an anecdote, clients come to you), each with a core-value line.
  - How it works: two example Loops (online coaching with ads, in-person coaching on content and referrals); the dashboard caption covers WhatsApp, email, any CRM or none.
  - Order: the free call now comes after the proof. "Keep going" links between sections. Both main buttons say "I want my free call".
  - Hero facts removed; the quote is signed "Therapist"; the case no longer names the clients; "not for you" adds the open-mind line and its link no longer breaks out of the sentence.
- **Home:** the five core values with icons replace "Why Sansara", right after the statement (one shared list).
- **Delivery time is four weeks everywhere** (home facts, the System promise, FAQ).
- **Checked:** `npm run verify`; production build without the lab; the exact build as a draft first: 14 pages on desktop (1366) and phone (390) with no broken images, sideways scroll or visible Pending; the lead form on `/client-loop/` carries name, WhatsApp, interest, `utm_*` and `fbclid` (POST intercepted); flip cards on the System and the home with mouse, tap, Enter and Escape, one open at a time; every in-page link has a target. After the deploy: sansara-media.com and the netlify.app address serve the new pages, `/lab/` is 404, and a test lead ("TEST Claude 2026-10-17 (borrar)", +44 7700 900417) raised the `lead` form's submissions from 3 to 4.
- **Open:** delete the test lead in the CRM; Meta's pixel tries to load an error-log image from `connect.facebook.net`, which `img-src` blocks (tracking is not affected); Ad 2's on-screen "Built in 10 weeks" should say four weeks; the founders' promises on the System still say "in your name".

## 2026-10-17

At the owner's request ("revísalo"), outside the calendar: a tracking fix.

- **Live:** Netlify deploy `6ad326cef1e83fd4c6049c18`. **Code:** `main` = `8ef2c61`, tag `release-2026-10-17`.
- **Meta Conversions API Gateway let through.** The Pixel has a gateway set up in Events Manager
  (openbridge: AWS primary, Google Cloud fallback); the site's Content-Security-Policy blocked it, so
  only browser events reached Meta. `connect-src` now allows those two exact hosts.
- **Checked:** after the deploy, the live CSP header carries both hosts; visiting `/system/` as an iPhone
  from the Facebook app, the browser sends PageView to Meta and POSTs to the gateway's `/events`, with no
  CSP error (the check answered both locally, so it added no events to the account).

## 2026-10-16, afternoon

At the owner's request ("Okay, deploy").

- **Live:** Netlify deploy `6ad23a3125f2bdbf36d252f1`. **Code:** `main` = `af74320`, tag `release-2026-10-16-afternoon`.
- Content: **the proof section is live with Alice's words.** A WhatsApp-style chat: her voice note (3:01)
  and two moments from it, translated from German and marked so. Not a screenshot of typed text.
  First name only, as the owner gave it.
- **Checked:** `npm run verify`, production build, every page on desktop and phone (28 of 28, no
  visible PENDING). After the deploy: `/content/` shows the chat with her name; `/consulting/` still
  shows no Kickstarter price.

## 2026-10-16

At the owner's request ("ok DEPLOY"), outside the calendar.

- **Live:** Netlify deploy `6ad222abe755e344a511bda8`. **Code:** `main` = `1aa2d7f`, tag `release-2026-10-16`.
- Content: **a keynote animation under the hero.** Attract, Trust and Sell pass with their icon, line
  and node, then the ground turns dark and "Every post has one job." lands. Code, not video:
  6 KB of CSS and 3 KB of JS. Plays once when in view; "Play again"; reduced motion shows the last frame.
- **Checked:** `npm run verify`, production build (no lab), every page on desktop and phone (28 of 28
  clean), the animation plays to the end on `/content/` and is centred on desktop and phone. After the
  deploy: `/content/` serves the animation and its two files; the lab stays private (404).

## 2026-10-15, evening

At the owner's request ("remove the Kickstarter price of the website… and deploy").

- **Live:** Netlify deploy `6ad0f009964e74e6a5af59cb`. **Code:** `main` = `785e6f6`, tag
  `release-2026-10-15-evening`.
- Consulting: **no price on the page.** Kickstarter is "Price on a call" like Growth and Scale; the
  FAQ asks "How much does it cost?" (one fixed price per program, agreed on a call, in writing).
- Consulting, Kickstarter: a program done with us, not a two-hour workshop; the channels of your
  choice (social media, ads or both) instead of Instagram only; 1:1 sessions with an expert and
  WhatsApp support instead of the workshop recording.
- **Checked:** `npm run verify`, production build, every page on desktop and phone (28 of 28 clean).
  After the deploy: `/consulting/` shows no price and no Instagram, and shows the new wording.

## 2026-10-15, hotfix (afternoon)

Outside the calendar, at the owner's request ("Sí, venga, arréglalo"): the lost tap could cost leads.

- **Live:** Netlify deploy `6ad0a11ac618099539789ac1`. **Code:** `main` = `develop` = `6a51bfb`,
  tag `release-2026-10-15-hotfix`.
- Lead form: **Email and WhatsApp as two fields**, one or both, at least one, each checked when
  filled in (owner, 2026-10-15). The CRM reads `email` and `whatsapp` with no change.
- Fix: a tap on the privacy box (or the send button) right after leaving a wrong field was lost,
  because the error message pushed the box down under the finger (25 px on desktop, 47 px on a
  phone). Error messages now wait until the press is over.
- Release notes (this file).
- **Checked:** `npm run verify`, production build without the lab, every page on desktop and phone
  (28 of 28 clean), 9 email/WhatsApp combinations, the tap on the privacy box and on the send button
  with mouse and touch. After the deploy: the live pages serve the two fields and the fix; Netlify
  registered the new `email` and `whatsapp` fields; a test lead with both ("TEST Claude hotfix 15-oct
  (borrar)", test-hotfix@example.com, +44 7700 900124) was saved by the form at 09:47 UTC.

## 2026-10-15

- **Live:** https://sansara-website-v2.netlify.app, Netlify deploy `6ad07c31d4348d9b73310a23`
  (manual upload of a production build; the site is not connected to GitHub).
- **Code:** `main` = `develop` = `270284b`, tag `release-2026-10-15`.
- **Previous production:** a manual upload on 2026-10-02 (commit history up to `a9d5f7e`, 2026-09-30).

### New pages

- **Consulting** (`/consulting/`), replacing the coming-soon page. Built from the owner's
  brochure (German PowerPoint): Kickstarter, Growth and Scale as one path, Kickstarter in four
  steps, the Business Foundation Kit (with two new items: the offer structure and concepts of
  the deliverables), Kickstarter at 2,200 €, Growth and Scale priced on a call.
- **Done-for-You Services** (`/services/`): six areas, how a project runs, FAQ.
- **Content and Social Media** (`/content/`): two plans with prices, the monthly process, FAQ.

### Home

- "Which offer fits" is its own section: three large flip cards with a pen that circles
  "Click to discover" (Rough Notation, self-hosted).
- The pen underlines the italic words of the headline.
- Content and Social Media in the offers switcher and the strip of areas.
- Five facts in one line, with operations and the countries served.
- Fix: a mouse click on a flip card no longer turns it straight back (the card already turns on hover).

### Lead form and tracking

- Meta Pixel on every page; `Lead` when a form is saved.
- After sending, "Book your call" opens WhatsApp (+34 611 017 148) with the visitor's name in the message.
- The ad origin (`utm_*`, `fbclid`) travels to the CRM, so ad leads are marked as ads.
- `loop.sansara-media.com` opens the Client Loop landing.
- The contact field is "Email or WhatsApp": a WhatsApp mark shows once a number is typed, and a
  phone must start with its country code (+ or 00), the same rule as the CRM. On 2026-10-14 a UK
  lead wrote "07484 732570", the form let it through and the CRM dropped it.

### Other

- Testimonials in English only on The System and the Client Loop landing.
- The System says content is a separate service, with a link to `/content/`.

### Checked before the deploy

- `npm run verify` (tokens, links, pending list) and a production build (`CONTEXT=production`,
  14 pages, the design lab left out).
- Every page on desktop and on a phone (28 views): no JavaScript errors, no broken images, no
  sideways scroll, no visible PENDING.
- The lead form end to end from Home and from Consulting (sending intercepted), the flip cards
  with mouse, touch and keyboard.
- After the deploy: a test lead sent through the live form ("TEST Claude 15-oct (borrar)") reached
  the CRM's intake (HTTP 200 at 08:41 UTC). To delete in the CRM.

### Known and open

- **Privacy policy and Legal notice are still coming-soon pages**, while the form links to the
  privacy policy and the Meta Pixel runs. The owner's drafts are on the old site.
- **The Meta Pixel loads before cookie consent.** A consent banner is needed in the EU.
- The form's intro promises "the booking link right after"; visitors get a WhatsApp button. A
  Calendly link can replace it once the owner sends it.
- Website leads still land in the CRM's "Example client", not a "Sansara Media" client.
