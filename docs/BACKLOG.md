# Backlog — Sansara Media website

Everything still open for the website, in one place (owner, 2026-10-16), ordered by priority. Ship
items through the monthly release (`RELEASES.md`, `sansara-deploy` skill): next release 2026-11-16.
Values the site is waiting for also live in the `copy.md` files as `PENDING:` (`npm run verify` lists
them); this file says why they matter and who has to act. Done items move to `RELEASES.md`.

## 1. Legal, before spending more on ads

- [ ] **Privacy policy and Legal notice.** `/privacy/` and `/legal-notice/` are still "coming soon"
      pages, while the lead form links to the privacy policy and the Meta Pixel runs on every page.
      Meta's ad rules and the GDPR need a real policy. The owner's drafts are on the old Astro site
      (`legacy/astro`, `src/i18n/legal/en.json`), with the company details marked pending.
- [ ] **Cookie consent for the Meta Pixel.** The Pixel loads before any consent; in the EU it may only
      load after the visitor accepts. A small banner (accept / reject), the Pixel loaded on accept only,
      the choice remembered. Lead and ViewContent events then fire only for those who accepted.

## 2. Lead form and the way to book

- [ ] **Start the calendar warm-up earlier (found after the 2026-11-03 release).** On the live site the hidden
      calendar starts about 20 s after the page begins loading on a slow phone, because `lead.js` arms the scroll,
      touch and key listeners only after the page's `load` event. Arm them at once; keep only the 4 s fallback timer
      after `load`. Then measure again with `cal-speed` (8 s and 30 s of reading).
- [x] **Calendly is slow to appear in the booking pop-up (owner, 2026-11-02: for the 2026-11-16 release).** Built
      2026-11-03 (`feature/calendly-warmup`, decisions.md), live 2026-11-03: the calendar is built ahead, hidden, and
      our own loading state with WhatsApp after 8 s. The original note:
      Measured on `/client-loop/` with simulated phones, empty cache, tracking blocked: the page itself is
      visible in about 2 s (578 KB), but after tapping a booking button the calendar takes 7 s on a fast phone
      on 4G, 15–22 s on a mid-range phone on 4G and about 35 s on slow 4G. Until then the pop-up shows only
      its header and Calendly's two faint grey dots, so people may close it at the moment they want to book.
      Calendly only starts loading on the tap (`loadCalendly` in `pages/_assets/lead.js`). To do: (1) warm
      it up once the page has loaded (preconnect to calendly.com and assets.calendly.com, load `widget.js`,
      and if it holds up, render the hidden embed so the tap only shows it); (2) a clear "Loading the
      calendar…" state in our own colours, with the WhatsApp link as a way out after about 8 s. Measure again
      with the same three phone profiles before and after.

- [ ] **The intro promises "the booking link right after"**, but after sending, visitors get a
      WhatsApp button (+34 611 017 148). Either put a real calendar link on that button (Calendly with
      name and email prefilled: the owner sends the link) or change the sentence.
- [ ] **A "Sansara Media" client in the CRM** for the website's leads; today they land in "Example
      client". Then point the `lead` form's webhook at it (CRM backlog, "Web intake: loose ends").
- [ ] **New-lead alert to the owner's phone.** Today: a Netlify email notification can be switched on
      in the Netlify UI (Forms → Form notifications), no code. Later: a WhatsApp or Telegram alert from
      the CRM (CRM backlog).

## 3. Content and proof

- [x] **"What have you already tried?" section (owner, 2026-11-02: for the 2026-11-16 release).** Built on
      `feature/hero-declutter` on the System pages and /client-loop/ (where the ads land), not on Home; see decisions.md.
      First idea, on Home right after the hero: eight short cards, then the turn and the call button. The angle is from a slide
      the owner liked; each card is something real leads told us they had tried (October), so nothing is
      invented. Which lead said what stays in the private angles file, never in this public repo
      (`agencia/marketing/ads/callouts-dolor-nov/angulos.md`, angles 1 and 5). Draft: title "What have you
      already tried?"; cards: Posted more content · Paid an agency for leads · Added one more offer · Took
      bookings by DM and link in bio · Built a quiz, a challenge, a freebie · Waited for referrals · Ran ads
      on and off by yourself · Tried to figure it all out alone; turn: "None of it was wrong. It was never
      connected. You don't need one more piece. You need one route: from 'I follow you' to 'I booked a
      call.'"; then the call button. Design to be chosen in the lab (no numbered labels or tracked-caps
      kicker unless the owner picks them). The same list can become a 4:5 ad.

- [ ] **Alice's quote** (Content, live 2026-10-16): send her the link so she sees it; Christiane to
      confirm by ear that she says "gefehlt" at 0:25 of the voice note (translated "what was missing").
- [ ] **Content page values:** tax line ("Prices excl. IGIC/VAT", owner to confirm with the gestor),
      founding-clients line (decide the number and whether to show it), the client's time per month
      (measured in the pilot), the notice period after the 3-month minimum, and three before/after
      pairs (raw clip, finished Reel) with the client's written OK.
- [ ] **Content prices:** the page shows "from" prices for Starter and Complete. Decide whether they
      stay (Kickstarter's price was removed on 2026-10-15: "always the higher price, we can negotiate").
- [ ] **Approved testimonials** for Home and The System (decision #7: name, business and quote, with
      written OK) and for E-learning (plus one case with numbers the client agreed to share).

## 4. Pages still to build

- [ ] **E-learning and Course Platforms** (`/e-learning/`): still a "coming soon" page; the lab has a
      draft (`/lab/e-learning/`).
- [ ] **Book a call** (`/book-a-call/`): planned route; only its thank-you page exists.
- [ ] **Blog** (`/blog/`): phase 2.

## 5. Landings and domains

- [ ] **Three Client Loop landings exist.** The website's `/client-loop/` (live, form to the CRM,
      Pixel, `loop.sansara-media.com` opens it); `agencia/client-loop-landing` (never published);
      `business.sansara-media.com` (an old page uploaded on 2026-08-30). Proposal: redirect
      business.sansara-media.com to `/client-loop/` and keep one landing, or finish the standalone one.
- [ ] **Own domain: live, finish the details.** `sansara-media.com` and `www` already serve this site (seen 2026-10-17). Still to do:
      set `url` in `scripts/site.config.mjs` to it (canonical and sharing links), fix `loop.sansara-media.com` (its
      HTTPS certificate does not cover it: browsers show a security warning), and redirect `business.sansara-media.com`
      (an old page whose booking buttons point to a placeholder link).

## 5b. Search (from the SEO audit, `agencia/marketing/seo/SEO-PLAN-2026-12-24.md`)

- [x] robots.txt, sitemap.xml, a canonical on every page, Organization and founder data, the netlify.app host
      forwarding to the domain (release 2026-12-25).
- [ ] **Search Console and Bing Webmaster Tools** verified by the owner (DNS record in Netlify DNS), sitemap submitted,
      indexing of `/` requested; IndexNow ping after each release.
- [ ] **Decide the Loop Starter address**: `/loop-starter/` is `noindex` with a canonical to `/system/` (one body, two
      pages, 2026-10-10), so the name is not in Google. Keep, or make it the one indexable page.
- [ ] **Titles and descriptions with the audience word** (A/B per page in the plan, the owner's wording), `og:locale`,
      description lengths; a Service block with the price once a price is on an indexable page.
- [ ] **The parked Spanish page**: stays indexable with hreflang, or `noindex` until the Spanish site returns (ask).
- [ ] Smaller items from the plan: `defer` on the Pixel script, a branded 404 page, `favicon.ico`, AVIF/WebP pictures
      with sizes, headings that are tags (`h3` "Free") as paragraphs, IndexNow key file.

## 6. Spanish version

- [ ] **Translate the site into native Spanish** (Spain, "tú"). About 9,200 words across the 11 live
      pages; the build already supports it (`copy.es.md` next to each `copy.md`, `languages: ['en', 'es']`,
      pages under `/es/`). Also: an EN/ES switch in the header, `lang` and `hreflang` per page. Keep the
      form's answers (interest) in English so the CRM's labels stay one language. Every later copy
      change then has to be made twice. Estimate (2026-10-16): 3–4 hours of work, 1–2 hours of the
      owner's review, one deploy. Decide first: the whole site or the key pages only (Home, Content,
      Consulting, Services, the form: about 5,000 words).

## Ideas

- Keynote animations for other pages, in code like the Content one (`/lab/content-keynote/`).
- More in `docs/DESIGN_IDEAS.md`.
