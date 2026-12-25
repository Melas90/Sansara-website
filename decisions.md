# Decisions

One dated line per decision, newest last. Design answers also go into `docs/DESIGN_SPEC.md` or `docs/MOTION_SPEC.md`.

## 2026-09-27 — The rebuild

- **v2 brief replaces the Astro site.** The owner pasted `docs/CLAUDE_CODE_BRIEF.md` (v2, 27 Sept 2026) and chose option 2 of three: start again from the new brief rather than reconcile it with the Astro/Tailwind site in three languages. Reasons: the new brief reverses the old design rules (pill buttons, italic accent word, gradient bands, expressive motion), is English only, and has a different offer structure (The System, Consulting, Services). Reconciling would have cost more than rebuilding.
- **Same GitHub repo and Netlify site, a fresh branch.** `v2` is an orphan branch with no shared history. The old site stays readable on `develop` and in `main`'s history. Staging and production URLs and the Netlify connection are kept. GitHub cannot open a pull request between branches with no common ancestor, so go-live will be a local merge into `main` with `--allow-unrelated-histories` (or a force-push of `v2` to `main` after the owner's go), recorded here when it happens.
- **Work happens in a git worktree** at `C:\Users\diezg\sansara\website-v2` so the Astro checkout in `website/` is untouched. Once v2 is live, `website-v2` becomes the only checkout.
- **A small build script, no framework.** The brief wants plain HTML with shared partials and copy in `copy.md`. Plain HTML cannot include a header on its own, so `scripts/build.mjs` (about 200 lines, no dependencies) stitches partials and copy into pages. The alternative, copying the header into every page, drifts within a week. The prototype code is the live code on Netlify (open decision #10); every option in the lab still carries an Elementor route.
- **`copy.md` is a strict, small format**: `## Section` headings, `key: value`, lists with `-`, one level of `###`. Words are edited only there. A value that starts with `PENDING` renders as a visible marker and is listed by `npm run verify`.
- **Fonts are self-hosted** (`brand/fonts/`, OFL) rather than loaded from Google Fonts: faster, no third-party request, no consent question for a German or EU audience later.
- **The no-AI-slop rule from the old brief carries over** as a standing rule in `CLAUDE.md`, at the owner's request mid-session. The new brief's explicit choices (pills, italic serif word, gradient bands, entrance animations) are allowed; the rest of the "tells" list stays banned.
- **No `funnels/system-lp-en/index.html`.** The file the brief adapts for the System page is not on this machine. The owner confirmed the System page is built from the brief and `references/live-page-copy.txt`.
- **Header without a `details` element.** The mobile menu is a button plus 15 lines of JS; without JS the list is simply visible below the header. A `details` element cannot be forced open on desktop in every browser.
- **The contact panel hides itself only after JS runs** (`motion.js` sets `hidden`), so the form is always reachable without JavaScript (brief §2.4).
- **Only `transform` and `opacity` are animated, plus the SVG stroke of the success checkmark.** Opening the contact panel changes layout once, on click, which is a user action and not an animation.
- **The lab is left out of production builds** (`CONTEXT=production` on Netlify). Branch deploys and previews include it.
- **Thank-you pages exist from the start** because the two Netlify forms need somewhere to land. They use the foundation only: headline, one line, buttons. No new design element.
- **Derived tokens not in the brief**, flagged in `brand/design-system.md`: `--text-h3`, `--radius-field`, `--text-small`, dark-band text colours. The owner can change them in one place.

## 2026-09-27 — Design interview, Round 1 (owner followed every recommendation)

- **R1.1 What We Do: A, three cards side by side.** All three offers visible at once, same size and structure. Rejected: B tabs (hides two offers behind a click), C alternating rows (needs a visual per offer, makes the section long), D bento (a mosaic always ranks one tile above the others), E flip cards (hides half the information behind a gesture).
- **R1.2 Helper line: A, visible.** A question with three answers under the cards, linking to the three pages, plus "still not sure" to `#contact`. Rejected: B folded line.
- **R1.3 Section layouts: C, mixed.** Editorial (heading in the left third, content offset right) is the default for anything with a list; centred only for the statement and the contact band, so the page changes rhythm.
- **R1.4 Icons: C, none.** Lists use the small ember dot; real sequences use a numbered circle. Rejected: line icons, filled icons (fastest way to look like every other agency site).
- **R1.5 Hero visual and imagery: A, type only** until real photography of the team and the work exists. No stock, no renders or illustrations unless the owner brings a direction later.
- **R1.7 Contact band: A**, one button, the form rises in (as in the brief). Rejected: B two columns with the form always visible.
- **Secondary text colour.** `--brown-2` stays for the 12px bold labels and hints; sentences under 18px use the new `--brown-2-text` `#7A5B3B` (4.5:1 on card). `.muted` uses it.
- **R1.6 Founders layout** stays open until decision #12 (who appears). The home page shows the one-person frame as a neutral default with pending markers.
- **FAQ rows** on the home page are plain `details` elements with a hairline between, no accordion widget. Not a Round 1 question; it is the least "designed" form and can be restyled once the owner sees it.
- **Chosen styles moved from the lab into `site.css`** (offer cards, helper line, editorial layout, placeholder frames). The lab keeps the rejected variants with their labels.

## 2026-09-27 — Five home directions

- **The owner saw the first prototype and found it still looked generated** ("still looks like Claude"). She asked for alternative home designs, first three, then five, on roughly the same colours, and allowed the brief's visual details (pills, italic serif word, gradient band, type roles, ground colour) to be overruled step by step for the sake of comparison. Built as `/lab/home-1/` to `/lab/home-5/` with an index at `/lab/homes/`: 1 Ledger (brief kept, cards replaced by hairline rows, bigger type), 2 Grid (one sans, square corners, twelve columns, margin labels), 3 Sun (serif headlines, ember disc, ember statement band, arch panels), 4 Night (dark ground, cream type, ember light), 5 Poster (square, no serif, edge-to-edge type, colour blocks, underline CTAs, marquee). All use the same copy and tokens; each has one stylesheet in `pages/_assets/lab/`.
- **Honest diagnosis recorded:** the first prototype sat exactly on the most common generated look (cream + serif accent + terracotta + rounded cards + centred statement), which the brief's own spec points to. The way out is composition, scale and structure, not new colours.
- **Mechanical QA (build, screenshots, overflow checks) is delegated to a smaller model**, at the owner's request, so the design work stays with the main session.

## 2026-09-27: hero and photos (lab, round three)

- The orb is out. The owner liked option 4 of the hero lab best: the three offers as a fanned deck of cards, now with an icon each. It sits in Cris's hero (A).
- On the owner's request the lab has two photo variants of Cris's page (A2 mockups, A3 photo-led) next to the version without images. They use free Unsplash photos as placeholders, marked "Stock photo, placeholder" on the page and listed in `pages/_assets/lab/stock/CREDITS.md`. This is a lab-only exception to "placeholder frames, never a stock image": no stock photo goes live, and no stock face stands in for a real person.

## 2026-09-27: home and About built (branch feat/home-about)

- **Home** is the photo-led Cris direction (lab A3) with the offer deck in the hero. Its styles and script moved out of the lab into `pages/_assets/home.css` and `home.js`; the lab files stay for comparison.
- **About** (`/about/`) is built from the owner's own About copy on the Astro site (develop, `src/i18n/sobre/en.json`), marked as working copy waiting for her approval. Nothing new was written. Two portrait frames for Miguel and Christiane; roles, bios and portraits are Pending (decision #12). The service pages wait.
- **Photos:** the home and About use the free Unsplash placeholders from the lab, each marked Pending on the page, so `npm run verify` lists them until real photos replace them. They must not go live (`pages/_assets/images/placeholder/CREDITS.md`). People are never shown with stock photos.
- **Lead pop-up** (owner request): one Netlify form, `lead`, kept short on purpose: name, email or phone, interest, consent, plus a hidden `source` naming the button and page. No outside form tool, no WhatsApp (the owner dropped it). It opens from the closing band's "Let's talk", an "Ask about this offer" button in each offer panel (preselects the offer), a line after the four steps, and a floating "Get in touch" button that appears after the hero and hides over the closing band and footer. It never opens by itself. Submissions land in Netlify Forms; the CRM gets them later through a Netlify webhook or an integration.
- **copy.md:** a list item in double quotes is always a string. Two About lines were silently dropped because they contain ": ".

## 2026-09-27: The System page and the Client Loop landing page (branch feat/system)

- Built from the owner's own landing page (`sansara-CALL-page.html`, kept out of git): the copy is hers, streamlined (fewer dashes and middle dots, the same claims), in `pages/system/copy.md`.
- One body, two pages: `/system/` inside the site (full header and footer) and `/client-loop/`, a standalone landing page for ads (slim header with one button, slim footer, `noindex` with a canonical to `/system/`).
- Every call to action opens the lead pop-up with "The System" preselected and a `source` naming the spot. The owner dropped WhatsApp; the form is the only way in.
- Left out: the Botpress chat assistant (third-party script) and the "live demo" section, which promised an instant confirmation and reminder the Netlify form does not send.
- The hero shows the Client Loop itself: the gold loop from the hero lab with the five moments on it and a spark travelling round.
- To confirm with the owner: that Vero & Rafa (Terapias El Templo) agreed to be named on the site and in this public repo; "live in 15 days" against open decision #6; the portrait of Miguel and Christiane (Pending).
- Owner feedback on the first build (same day): italic accents on this page in the brand's dark orange (`--orange-dk`; the light orange is too pale on sand, it stays for accents on dark); "The real problem" redesigned (the four sentences as chat bubbles, the turn, the cause, a dark conclusion card); "Ends" on the steps renamed "No more"; the founders section reframed as "Meet the founders" with the owner's positioning: Miguel from high tech, semiconductors and scale-ups (operations, infrastructure, business development; no job title), Christiane from a creative background in marketing, digital marketing and automation, the blend as the reason they can tailor any solution. The owner does not want the studio to read as "just two people"; the About page ("Two people. Small on purpose.") needs the same review.
- Build: `copy.md` lines that a block does not read (for example keys written after a list) now fail the build instead of disappearing.

## 2026-09-27 (evening): home first, one form, Netlify preview, CRM link

- **Scope:** the owner wants the home page finished properly before any other page. Consulting, Services, Blog, Book a call and the legal pages stay unbuilt for now.
- **No booking calendar for now.** The form is the way in. Every "Book a free call" button (header, hero, footer) opens the lead form (`/#lead`), and the closing band's "Prefer to pick a time? Book a call" line is removed. A calendar comes back only if the owner asks.
- **The lead form feeds the CRM.** A signed outgoing webhook on the Netlify form `lead` posts each submission to the Sansara CRM, which stores it as a customer (name, email or phone, interest and source in the history). Tested end to end, including a submission typed by the owner. It points at the CRM's test client for now.
- **Hosting (#10), leaning Netlify.** The site runs on the Netlify project `sansara-website-v2`, uploaded by hand, Forms on. Recommended: keep it on Netlify and point sansara-media.com at it, because Netlify Forms stop working if the files move to WordPress. Not decided yet.
- **Icon lab** proposed by the owner, not built yet. It settles the conflict between R1.4 (no icons) and the hero deck's one icon per offer.
- **Bug fixed:** the build swallowed copy errors, so home, About and The System were deployed without text. A copy error now fails the build.
- The brief now opens with a "Current state" section that overrides older sections. Keep it up to date instead of re-asking settled questions.
## 2026-09-28: the client dashboard on The System page

- At the owner's request, "How it actually works" on `/system/` ends with a photo of a tablet on a wooden desk showing Sansara's own CRM pipeline, with the caption "Your own client dashboard. Every enquiry and booking in one pipeline, in your name." The scene is AI-generated (Magnific, Nano Banana Pro) around a real screenshot of the CRM with demo customers only. The client's name is cropped out, and nothing from any real client appears. It is not a stock photo of a person, so the no-stock rule holds. File: `pages/_assets/images/system/crm-tablet.jpg`.
## 2026-09-29: the "Be ___." motto on the home page

- The owner made an animation from the Client Loop keynote (`sansara-loop-keynote.png`): "Be" stays and the italic word swaps (seen, chosen, booked, remembered, Sansara), each with a line icon, a dot moving down a small orange timeline, and the card turning espresso on "Be Sansara."
- **Where:** on Home, in the statement section right under the hero (option 2). The eyebrow reads "The Sansara Client Loop", as on the keynote. The owner sees it as the studio's motto, not as one offer, so it stays on Home. The service cards stay at the top of the page "for now". The hero was the alternative and was not chosen; putting it on /system/ as well is still open.
- Rhythm: one word every `--rotate-every` (the hero line's 2.8 s), and the last word holds a little longer. It runs only while on screen. Without JavaScript or with reduced motion it shows "Be Sansara." still. Screen readers get the whole motto in one sentence.
- The icons are five line icons drawn for this card only. The icon lab (open) may replace them.
- A standalone version (1080×1350 WebM plus the HTML) was made for Canva and social media, outside the repo.
## 2026-09-29: the founders photo

- The owner supplied a photo of the two founders in the studio (`C:\Users\diezg\sansara\founder.png`). It replaces the stock photo in the home founders arch and in the About hero arch, and the Pending frame under "Meet the founders" on /system/ and /client-loop/, where it uses a 4:3 crop. The dark film border is trimmed. Files: `pages/_assets/images/people/founders.jpg` and `founders-wide.jpg`. Alt text is shared as `shared.people.founders_alt`.
- On /system/ the photo now sits at the top of its column and stays in view beside the long story (sticky, desktop only).
- Still open under decision #12: roles, bios and the individual portraits on About, and the founders text on Home.
## 2026-09-29 (evening): the cards stay on top, lighter; more in the offer lists

- Tried and reverted the same evening: the motto in the hero, with the offer cards cascading lower down. The owner decided the cards stay on top. The layout stays hero (cards), then the motto beside the photo, then "Three ways to work with us" (list with panels).
- Less text (the owner found the home too text-heavy): the hero cards now show only number, icon, name, promise and link. The lists live in "Three ways to work with us" only.
- New points in the offer lists (owner): The System adds "Your own CRM, every contact and booking in one place" and "Nurturing and upselling that bring clients back". Done-for-You Services adds "Automations", also in the moving strip of areas. The wording is working copy.- Card 00 (owner, same evening): the hero deck gets a dark cover card on top, "00 · Three ways to work with us", with "Same studio, same standards. You choose how much we take off your plate." and "Take a look at what we do" (to #what-we-do). The three offers sit behind it in a tighter fan of four.- Founders on Home (owner, same evening): the panoramic collage of the two founders (`founders-collage.jpg`, from Magnific) replaces the arch photo. It sits full width in a white print frame, tilted -0.8° and straightening on hover (not tilted on phones), with the title centred above and "More about us" below. The portrait collage was not used: it has text baked into the image ("WHO WE ARE", a "JAN 2024" calendar, and a leftover prompt note "03 / 07 mono, tracking .22em" in the corner). About and The System keep the studio photo.
## 2026-09-30: coming-soon pages, and the go for main

- Services, Consulting, Blog, Privacy and Legal notice are not built yet. Each route now shows one "coming soon" page (`pages/soon/`): "We're building this page. We're working hard to build our website and bring the best to your business. This page is coming soon. In the meantime, feel free to ask us anything.", with a button that opens the lead form. Owner's words, tidied; pending approval. The pages are `noindex`.
- The privacy policy and legal notice have drafts of the owner's own on the old site (`src/i18n/legal/en.json` on `develop`), with the company details marked pending. They should replace the coming-soon page before the site goes on the real domain.
- Every remaining "Book a call" link outside the lab opens the lead form.
- The owner gave the go to put the photo-led site on `main`.

- Branches (2026-09-30, owner): the same flow as the CRM. `develop` holds the site and `main` is production; features come off `develop` and a release fast-forwards `main`. The Astro site moved to `legacy/astro`. `develop` was moved onto the photo-led site by a merge (nothing rewritten). The `website` folder now has `legacy/astro` checked out and `website-v2` has `develop`.
- "Not sure which fits?" as flip cards (owner, 2026-09-30): three cards, the front asks the visitor's situation as a question ("Do you know exactly what you need?", "Do you just want it to work?", "Tried many things and nothing seems to work?") with a "Flip to see" hint; the back names the offer and when it fits, with an Explore link. Consulting's back is the owner's line: guidance first, the strategy drawn together, implementation later, with us or without us. Flips on hover, tap or keyboard (Escape flips back); under reduced motion it crossfades; without JavaScript both faces are stacked and readable. Working copy, pending approval. Replaces the earlier list (R1.2 A).
- Hero photo (owner, 2026-09-30): the owner's photo of the motto cards on linen ("Be seen. Be chosen. Be booked. Be remembered. Be Sansara.", tied with an orange thread; `pages/_assets/images/home/hero-cards.jpg`) fills the hero, and the headline, lead, buttons and facts sit on its plain left half over a soft cream fade. The offer deck left the hero, so the offer cards appear once, in "Three ways to work with us". Under 900px the photo sits below the copy instead of behind it. The photo is 1376×768; a larger version would be sharper on big screens.
- Motto section (owner, 2026-09-30): the "The Sansara Client Loop" label above the card is gone (the hero photo already says it), the Pending tag on the section's photo is hidden (the photo is still a stock placeholder, noted in the markup), and the words swap every 1.7 s (`--motto-every`) instead of 2.8 s, so scrolling visitors notice it moves.

## 2026-09-30: E-learning and Course Platforms, the second product

- The owner wants a second product next to the Client Loop: done-for-you e-learning and course platforms on Kajabi, LearnWorlds and others on demand, sold as one closed package, and built inside the Loop when a client takes the whole path. Positioning and structure follow the reference the owner sent (a Kajabi specialist's page: "built the right way from the start", strategy before setup, what's inside, proof, one call to action), in Sansara's own words, not copied.
- Built at `/e-learning/` (`pages/course/`): hero with the platforms line, the three situations, "strategy before setup", the two ways (on its own / inside the Loop), the package with price ("one fixed price, agreed in writing"), timeline ("agreed on the call") and platforms, the five steps, proof (Pending: testimonial and case), FAQ, the closing band. Every call to action opens the lead form with "E-learning and Course Platforms" preselected (new option in the form). No delivery time and no package levels, on purpose (owner).
- The menu and the footer get an "E-learning" tab; the Services panel on Home gets the line "Building a course? See E-learning and Course Platforms". The hero image slot is Pending (a real platform we built, never stock) and hidden on phones until it exists.
- Flip cards: opening one closes the others (the owner saw several open at once on touch).
- Same evening (owner): the e-learning page goes on standby. `/e-learning/` shows the coming-soon message; the full page is kept as a draft in the lab (`/lab/e-learning/`, `pages/_lab/e-learning.html`, not in production builds). The menu and footer tab are removed; the Services-panel hint on Home stays.
- Customer-ready (owner, 2026-09-30): no visible Pending on the public pages. Hero sentence closed without the pending ending; founders line on Home and the two bios on About in the owner's own words (from The System's "Meet the founders"; no job titles, no portraits yet); FAQ on cost and time answered with the fixed-price and agreed-date lines; newsletter line "Practical notes on marketing that works, now and then. No spam."; response time "We reply within two working days" (the owner's line from the old site); social links out until the networks are named; the home proof section out until an approved testimonial exists (decision #7); stock-photo tags hidden (the photos are still placeholders); favicon cut from the wordmark's S, and the hero-cards photo as the sharing image, with the Netlify address as the site URL until the domain is pointed. "Legal notice" renamed "Imprint".
- Home FAQ as objection handling (owner, 2026-09-30): ten questions in the order a visitor's doubts come up (price, time, "a small business like mine", "I already have a site", "burned before", "do you promise results", "my time", "not technical", "tied to you afterwards", "which offer"). Answers use only facts already on the site: fixed price in writing, an agreed date, everything in your name, handover with a walkthrough, one contact person, no result promises. Working copy, pending approval.
- "We start from what you already have" (owner, 2026-09-30): most clients arrive with ads, a following or a page that half works. The site now says so where people decide: the System's promise on Home, the intro-call step, FAQ answer 4, the System page's "How" lead and a new "This is for you if" line. Built on top of what works; from scratch only when nothing is worth keeping.
- Facts row (owner, 2026-09-30): five facts in one aligned line: 10+ years in marketing, 10+ years in operations, Days to build and launch, One fixed contact person, DACH · FR · ES countries we serve. On phones a two-column grid with the countries across the bottom.

## 2026-10-11: five more directions, each on a different library (lab only)

- The owner asked to keep exploring next to the photo-led home, because the site still reads like many other generated sites, and to try libraries other than the usual ones, with small or larger changes to the brand but no new palette. Built as lab pages with an index at `/lab/directions/`: 1 Thread (`/lab/thread/`, GSAP with ScrollTrigger: the hero photo's orange thread drawn through the page as you scroll), 2 Loop (`/lab/loop/`, Three.js: the Client Loop as a 3D ribbon behind the page), 3 Table (`/lab/table/`, Matter.js: the cards dealt onto a linen table, loose), 4 Marker (`/lab/marker/`, Rough Notation and Rough.js: a typed sheet marked up by hand, plus the Caveat font), 5 Volume (`/lab/volume/`, GSAP SplitText and Lenis: one heavy typeface, whole screens of ember and espresso). Same copy, tokens, header, footer and lead form; one stylesheet and one script each in `pages/_assets/lab/` (`dir-*.css`, `dir-*.js`). Nothing is chosen yet and the live home is untouched.
- **Libraries are a lab exception** to "plain HTML, CSS and small vanilla JS, no animation library" (brief §4, hard rule 7). They are self-hosted in `pages/_assets/lab/vendor/` (the site's CSP only allows our own scripts), and `npm run verify` skips that folder for the tokens-only check. If a direction is chosen, its library becomes an approved dependency and the rule is amended then; the other vendor files are deleted.
- Each page also answers to `?still` in the address: the finished state without motion, which is what reduced-motion visitors get.
- **Owner's reaction to the five (same day):** Loop and Marker go on; the others rest. Loop: the ending (the ground turning espresso with the loop above the closing line) is right, but the glazed ember tube read as slimy and the wrong kind of object, so shape, surface and colour had to change. Marker: liked, but too many marks and too much text; it should be tried with the photo-led home's real pictures, and one version should mix it with Thread, the pen going from one motto card to the next. Four concepts built from that, listed first on `/lab/directions/`: **Loop: cord** (`/lab/loop-cord/`, fine matte strands twisted into the loop), **Loop: ribbon** (`/lab/loop-ribbon/`, a flat matte paper band, clay and ember faces, no tone mapping so the colours are the tokens'), **Marker with photos** (`/lab/marker-photo/`, the hero photo with one circle drawn on it, offers as photo, name, promise and one handwritten line), **Thread and marker** (`/lab/thread-marker/`, the thread plus the pen circling the motto card in the middle of the screen, `data-scan` in `dir-marker.js`). The three Loop pages share `pages/_partials/lab-loop-body.html` and differ by `data-look` on the body. The first tube stays at `/lab/loop/` for comparison. Offer photos are still the stock placeholders (Services and E-learning share one picture); the owner will supply real ones.
- **"Which offer fits" (the flip cards), same day.** The owner: on the live home the three question cards are generic, cramped under the offers and skipped, though what they say matters; give them presence ("click to discover", bigger type, room), ideally with the marker and a path of questions answered Yes or No. Two versions built in the home's own styles at `/lab/which-fits/`, under today's block for comparison: **A** the flip cards as their own section (H2 heading, tall cards, the question large, an ember "Click to discover" button the pen circles when the cards come into view, the offer's name highlighted on the back); **B** the path (one question after the other on a hand-drawn line, each pops in when reached, Yes opens the answer for that offer, No shows a handwritten "No problem. Next question." and scrolls to the next, the last stop opens the lead form). New interface words are in `pages/_lab/copy.md` (Fits), pending approval. Either version would bring Rough Notation, Rough.js and the Caveat font into the live site (about 115 KB together), which needs the "no library" rule amended. Not chosen yet; the live home is unchanged.
- **Chosen: version A (the cards with the plus sign and the pen), built into the home (owner, 2026-10-11, branch feature/which-fits).** "Which offer fits" is now its own section between "Sansara at a glance" and the four steps (`#which-fits`): the heading at H2 size, three tall flip cards with the question large, an ember plus and "Click to discover", which the pen circles one card after another the first time the cards are in view; on the back the offer's name underlined by the pen, the answer, and the Explore link (new on the back). Under the cards, "Still not sure? Tell us where you are" opens the lead form. Version B (the Yes/No path) stays in the lab. Styles in `home.css` (`.fits`, `.fit`), behaviour in `home.js` §5, the new line `shared.helper.discover` in `pages/_partials/copy.md` (working copy).
- **First library on the live site: Rough Notation** (0.5.1, MIT, 11 KB), self-hosted in `pages/_assets/vendor/` and loaded on the home only. The owner's yes to version A is the approval the brief asks for (§4, layer 4). The rule in `CLAUDE.md` now reads: no frameworks, no Tailwind, no animation library except the ones listed in `pages/_assets/vendor/README.md`. Without the script the cards work the same, unmarked. Rough.js and the Caveat font were only needed by version B and are not on the live site.
- Still open here: the heading ("Three ways to work with us on your project") sits above three questions; the owner may want one that asks. The three Explore links lead to pages that are still "coming soon".
- **The pen on the hero headline (owner, 2026-10-11).** After choosing the cards, the owner asked for the marker on the home's title too, as in the Marker concept. Once the headline has risen, its italic words ("marketing that feels easy") are highlighted in see-through ember and turn ink so they read on the wash (`home.js` §7, `.hx h1.is-marked` in `home.css`). Same library as the cards, nothing new loaded. With reduced motion the highlight is there without being drawn.
## 2026-10-11: the Services page and the Content and Social Media page

- **Content and Social Media** (`/content/`, `pages/content/`) is built from the owner's copy of the same day (two tiers, Starter and Complete; positioning "content that brings sales, not likes"; source decisions in Confluence, "Content System"). Sections: hero, the four pains as chat bubbles and the turn, them-and-us table, the three jobs, content and ads together with the loop, the two tiers with terms and add-ons, who does what, how a month runs (five stacked steps with dates), what we measure, fit, FAQ, closing band. Facts the owner has not given (tax line, founding line, the client's time per month, notice period, proof) are PENDING in the copy and hidden on the page with `{{#if}}`, so no Pending shows; `npm run verify` does not list them for that reason. Prices are shown as "from" prices, against the site's rule of giving prices on the call: the owner decides (noted at the top of the copy).
- **Done-for-You Services** (`/services/`, `pages/services/`) replaces the coming-soon page: hero, six areas as cards (web design, branding, funnels and email, e-learning, automations, and content and social media, which links to its page; the others open the lead form), the four steps, "want the whole thing instead?" to The System, FAQ from the site's facts, closing band. The one-line descriptions of each area are working copy, pending approval.
- Footer Offers gets "Content and Social Media"; the lead form gets it as an interest. The header menu is unchanged (a menu change is the owner's call). The home's "Sansara at a glance" still lists the four earlier offers; adding Content there is open.
- **copy.md rule, again:** a list item with ": " inside must be quoted, or the build reads it as a key. Five lines in these two files are quoted for that reason.
- The System's "probably not for you" line "you want someone to run your social media or make content, that's not what we build" contradicted the new offer. It now says that is a different service, with a link to `/content/`, and that it works best with a system behind it. Working copy, same page as the rest of the fit list; also on `/client-loop/`, which shares the body.
- Home, 2026-10-12 (owner): Content and Social Media is the fourth entry of "Sansara at a glance" (before Consulting) with the same fields as the others, and "Content and social media" joins the moving strip of areas. Its panel photo is a copy of the Services placeholder until a real one exists (noted in `CREDITS.md`). The header menu is still unchanged.
- Lead form, 2026-10-15 (owner): the contact field is "Email or WhatsApp". A phone number means we write back on WhatsApp, so a WhatsApp mark shows inside the field as soon as the value starts like a number, and the hint asks for the country code. A phone must be in international form (+ or 00, 8 to 15 digits), the same rule as the CRM's intake: on 2026-10-14 a UK lead wrote "07484 732570", the form let it through and the CRM dropped it. A local number now gets "Please add your country code at the start".
- Consulting, 2026-10-15 (owner): `/consulting/` is built from the owner's brochure (PowerPoint, German), translated and set in the site's own components; the brochure's layout is not used. The first program is **Kickstarter** (the name on Home and in positioning.md, not the brochure's "Kickstart"). Kickstarter shows its full price, 2,200 € ("always the higher price, we can negotiate down"); Growth and Scale are priced on a call. The Business Foundation Kit adds two items that are not in the brochure: the offer structure (offers cleaned up into concrete packages) and concepts of the deliverables and the direction. Left out: the brochure's phone number and its testimonials (screenshots, not approved, decision #7). Working copy, pending approval.
- Lead form, 2026-10-15, later the same day (owner): "o el correo electrónico o el WhatsApp, pero si quieren dar los dos, también es válido". The single "Email or WhatsApp" field becomes two: Email and WhatsApp (with the WhatsApp mark), at least one, each checked when filled in; a phone keeps the country-code rule. The CRM reads `email` and `whatsapp` as they come and still reads the older `reach`. Fix found while testing it: an error message appearing when a field loses focus pushed the privacy box down under the visitor's finger, so the tap was lost (25 px on desktop, 47 px on a phone, live since 2026-10-15); messages now wait until the press is over.
- Consulting, Kickstarter copy, 2026-10-15 (owner): the page read as if a two-hour workshop were all a client gets. It now presents Kickstarter as a program done with us, with the strategy workshop as where it starts (no duration in the headline). Instagram becomes "the channels you choose, social media, ads or both" (steps, strategy guide renamed "Content and ads strategy guide", price takeaways, Growth's blocks). The workshop recording is replaced by "1:1 sessions with an expert": regular calls with one of our experts and support on WhatsApp in between ("You work with us, not with videos"). The owner's point about the pricing box is still to come.
- Consulting, 2026-10-15, evening (owner): "remove the Kickstarter price of the website". No program shows a price on the page now; Kickstarter's card says "Price on a call" like Growth and Scale, its box keeps what you take away and the call to action, and the FAQ asks "How much does it cost?" (one fixed price per program, agreed on a call and put in writing). This replaces the earlier decision to show 2,200 €.
- Content, 2026-10-16 (owner): the keynote animation tried in `/lab/content-keynote/` goes live under the Content page's hero: Attract, Trust and Sell pass with their icon, line and node, then the ground turns dark and "Every post has one job." lands. Built in code (`content-keynote.css` and `.js`, about 9 KB), not as a video, so it weighs nothing and costs no extra bandwidth; plays once when in view, "Play again" replays, reduced motion shows the last frame. Words in `pages/content/copy.md` (Keynote, Jobs). Deployed the same day at the owner's request, outside the monthly calendar.
- Content, proof, 2026-10-16 (owner): the Content page's proof section goes live with a client's words, shown as a WhatsApp-style chat: her voice note (3:01) and two moments from it as bubbles, translated from German and marked so. Never a screenshot of typed text: she spoke, in German. Attributed to "Alice", first name only, as the owner gave it when asked to publish. Only her praise of the reworked scripts is used; the rest of the note (her own struggle) stays private.
- Tracking, 2026-10-17 (owner: "revísalo"): the Meta Pixel has a Conversions API Gateway configured in Events Manager (Pixel config "openbridge": primary endpoint on AWS, fallback on Google Cloud Run). The site's Content-Security-Policy only allowed facebook.com, so the browser blocked every call to the gateway and only browser events reached Meta. `connect-src` in `netlify.toml` now allows those two exact hosts (not all of AWS or Google Cloud). If the gateway is re-created in Meta, its hosts change and must be copied again from the Pixel config.
- Values, 2026-10-17 (owner): Sansara Media's five core values (Clarity before complexity, Honesty over hype, Strategy that becomes reality, Partnership built on trust, Progress through evidence), each with its "in practice" line, are now one shared list (`shared.values` in `pages/_partials/copy.md`). The home shows them right after the statement, as a dark band, in place of "Why Sansara" (its four promises, including "Everything in your name", are gone: the owner sees that prospects don't care whether things are in their name). Not numbered, they are not a sequence; each has a line icon drawn like the motto's (one orange accent): a lens with one straight line, a speech bubble with a tick, a dotted path turning solid to a flag, two linked rings, a rising line. About and The System still have their own lists and should move to the shared one. "Transparent pricing" is in value 2 while no page explains how pricing works yet: to do.
- The System, Imagine instead, 2026-10-17 (owner): the "now / with the system" table becomes four flip cards, one per stage, with the home's flip component (hover, tap, keyboard; the pen circles "Click to imagine" and underlines the ending). Front: the coach's or therapist's pain in their words (little traction, leads that don't fit, no-shows and cancellations, clients who don't come back). Back: the ending (a full calendar, leads who actually fit, no-shows become an anecdote, clients come back), how the Loop gets there (only what the Client Loop grid says) and a line tied to a core value; the closing line is value 3. Light to dark, be seen to be remembered. Shows on /system/ and /client-loop/ (shared body); both pages now load Rough Notation.
- The System, 2026-10-17 (owner), later the same evening: the hero's facts row (10+ years · Coaches and business owners · Days to build and launch) is removed; the quote under the hero is signed "Therapist", without names or place. The Problem section now challenges the advice coaches get: three "They tell you" bubbles (post every day, reply fast, run more ads) each with "What actually happens" (from the Client Loop grid); the three paragraphs beside the turn are gone (copy kept in copy.md), and the dark box hands over to the cards: "Let us show you how easy this can be", with a "Keep reading" link down. "Probably not for you" adds: "You'd rather not question how you've done things so far. We will, kindly, and it only works if you're open to it." How it works shows two example Loops (a coach who grows with ads; a therapist who grows on content and referrals), examples only, every Loop built around the offer; they replace the "in practice" line. The dashboard caption says it is ready for WhatsApp and email, works with the client's CRM, and needs none to start. The steps' "No more" lines quote the new pains. Order changed so the ask comes after the proof: problem → imagine → how → why → case → founders → for you → free call → FAQ. "Keep going" links with a bobbing arrow between sections (Discover how, See it in a real business, Meet the people who build it, Is it right for you?).
## 2026-10-18: the System in Spanish

- **The System in Spanish** (owner: "a proper copy, not just a translation; the rest can stay in English for now"). `/es/sistema/` (`pages/sistema/`), the same body as `/system/` with words from `pages/system/copy.es.md`, in the slim landing-page shell (logo and one button, no menu), so a Spanish visitor never lands on an English page by accident. Written for Spain: tú, the words coaches and therapists here use, phrasing that works for women and men without "o/a", same claims as the English page and nothing added. The quote under the hero uses only the therapist's own Spanish words (two sentences); the English page's longer version has no Spanish original.
- Build: `site.languages` is now `['en', 'es']`, and a page is built only in the languages it lists with `<!-- @langs es -->` (without it, only English). So adding a Spanish page later is one `copy.es.md` and that tag; no empty Spanish pages are built.
- Shared Spanish words in `pages/_partials/copy.es.md`: only what this page uses (slim header and footer, lead pop-up, founders' photo). The lead form's interest options keep the English value the CRM reads (`label` shown, `value` sent), so leads look the same in the CRM whatever the language. Legal pages are English only; their links say "(en inglés)".
- hreflang: `/system/` and `/es/sistema/` point at each other (x-default English); `/es/sistema/` has its own canonical and `og:locale es_ES`.
## 2026-10-19: the Client Loop Check before the free call

- **The Client Loop Check** (owner's prototype "The Client Loop Check.html", 2026-10-19): a dozen questions in a pop-up, a snapshot of where the visitor's path leaks most (Be seen, chosen, booked, remembered), one thing to do this week, then the email as a **strict gate** to booking the call (owner). On **Home, The System and the Client Loop landing**, every free-call button (no topic, or the topic "The System": header, hero, cards, free call, closing band, floating button) opens the Check instead of the short contact pop-up. Buttons about another offer (Consulting, Services, Content, E-learning on the home) still open the contact pop-up.
- **One form, one notification.** The email step is sent as the existing **"lead"** form (name, email, interest "The System", source "loop check, …"), plus three new hidden fields on that form so Netlify keeps them: `weakest` (the biggest leak), `fit` (good, notyet, burned, nofit) and `answers` (every answer in words). The CRM only accepts the "lead" form, so a separate form would have been dropped; a second form for booking would have meant a second notification. After the email, "Book my free call" opens WhatsApp with the visitor's name and their biggest leak. A visitor who comes back in the same visit goes straight to booking.
- **The report is sent by hand** (owner: "for now nothing, I will send the report manually"). The text says it is written personally and can take a little while; nothing sends it automatically.
- **The call is sold on their own leak** (owner): after the results, "On your free call: “Be chosen”, together", what we look at for that stage, and the three things they leave with. The System's copy says it too: a five-minute check, then thirty minutes on the actual page, offer and messages to decide what to fix first. The prototype's "fifteen minutes" is thirty, as everywhere on the site.
- Built from the prototype: same questions, tips and scoring; set in the site's tokens and scoped to the pop-up (`pages/_assets/loop-check/`); every word in `check.en.json` beside the script, so a Spanish version is one more file. English only for now. Fixes found while testing in a browser: the "i" buttons were buttons inside buttons (browsers move them out of the option), the stage names read "be chosen" mid-sentence (now “Be chosen”), and the prototype's `.helper` class clashed with the home's.
- Later the same day (owner): "the button still says I want my free call and you jump into questions". The Check's first screen now bridges it, photo-led: the founders' photo ("We read every check ourselves before your call"), "One step before your free call", "Five minutes now, so your call is about *you*", why (we come to the call knowing the business instead of spending half of it on the basics) and the three steps in order: five minutes, your snapshot straight away, then your free call on that step. Button: "Start my five-minute check". The site's buttons keep "I want my free call".
- Then (owner: "too much; a few questions, five minutes, so we make sure we can help you and make the best use of your time"): the first screen is just the photo, "Before your free call", "A few questions, *five minutes*.", "So we know we can really help you, and your call is time well spent.", "Then you book your free call. No right answers, and you can stop any time." and the button "Start the questions". The three steps are gone.
- Photo (owner): Christiane from the Maria ad instead of the founders' photo, with "You're one step closer to your free call" above the title. The frame in place (`images/people/chris-check.jpg`, smiling with a thumbs up, from the third stick hook) is a placeholder: the owner prefers one where she leans forward over the table, to be chosen later.
- First screen (owner): it says what the questions are for, "These questions help us find your main pain point: the step where you lose the most clients. So your call is about what matters to you.", and what they get: straight away their biggest leak and one thing to do this week; afterwards a personalised report written by us. Tested end to end the same day: a submission through the draft reached Netlify with every field (weakest, fit, answers, source), the email notification goes to info@sansara-media.com, and the webhook to the CRM intake is active for all forms; the CRM accepts an email-only lead from the "lead" form but does not store weakest, fit or answers yet.
- Then (owner): what they get is three numbered steps, in order: 1. your biggest leak and one thing to do this week, 2. your personal report, written by us, 3. you book your free call. Photo still to be chosen (options in agencia/marketing/imagenes/loop-check-photo/).
- Photo chosen (owner): option 3, Christiane leaning over the desk and looking straight at the camera (from the "we knew exactly what she needed" take of the Maria ad).
- The chosen photo is taken from the 4K original recording (IMG_5673 at 3:57.15, converted to standard colour the same way as the ad) instead of the 1080p clip, so it is sharp: 1440×1080 on the site (142 KB); the full 2160×3840 frame is kept in agencia/marketing/imagenes/loop-check-photo/.
- Booking after the Check (owner: "they should have both: book the call directly, or contact us on WhatsApp if they have a problem"): "Book my free call" opens the calendar with their name and email filled in, and "Questions first? Write to us on WhatsApp" sits under it. The calendar link lives in `pages/_partials/copy.md` (`shared.lead.calendar_url`) and is PENDING until the owner sends it; until then the WhatsApp button is the booking button ("Book my free call on WhatsApp"). The photo is now a larger 4:5 crop of the 4K frame, from the neon sign to her hands on the desk (owner: "you cut it in half").

## 2026-10-19: the Sansara icon set (lab)

- Owner: "a set of icons for the website: they see you, reach out, follow up, book you, come back, and the CRM, ads, Instagram, social media". Fourteen icons drawn like the home's value icons (48-unit grid, one ink line, one orange accent): the five steps of the Loop (seen, reach, follow, book, back) and nine tools (client dashboard, ads, Instagram and social, WhatsApp and messages, email, your page, referrals, automations, assistant). No platform logos (Meta's rules): social is a phone with a heart, WhatsApp two chat bubbles. In `pages/_partials/loop-icons.html` as symbols; shown at `/lab/icons/` on cream, on dark, and on The System's five steps in place of 01 to 05 (each step got an `icon:` key in `pages/system/copy.md`). Not on a live page until the owner chooses.
- Adopted (owner, 2026-10-19: "you can put the icons as well"): The System's five steps (How it works) show the icons in a peach disc in place of 01 to 05, on /system/, /client-loop/ and /es/sistema/ (the symbols are included by `system-body.html`).
- Photo (owner: "slightly less zoomed in"): on a phone it stays on top (a little shorter); from 640 px wide the whole portrait sits beside the text instead of being cropped into a wide box.
- **Scroll nudge** (owner, 2026-10-19: "the quiz as a pop-up when people scroll down, not annoying, a couple of times per visit"): a small card bottom right (bottom sheet on a phone), "Where are you losing clients?" with "Start the check". It appears once the visitor has read about half the page; if they close it, once more near the end and only after 45 seconds; never a third time in a visit, never once the Check is done or open, never over another pop-up. The floating "Get in touch" button hides while it shows. On Home, The System and the Client Loop landing (wherever the Check is).
- **Scroll pop-up replaces the nudge card** (owner, 2026-10-19: "I mean the pop-up. With the picture… in the middle of the screen… take your free assessment"): scrolling opens the Check itself, centred, with Chris's photo; its kicker reads "Take your free assessment" (from a call button it stays "You're one step closer to your free call"). Same limits as the card: first at about half the page, once more near the end only after 45 seconds, never a third time in a visit, never once the Check is done, never over another pop-up. The small card is gone.
- **Pixel steps of the new funnel** (owner: "a Lead when they get the freebie, and something after they book, Schedule"): `LoopCheckStarted` (custom, they start the questions) → `Lead` (email left, with their biggest leak as content_category) → `BookingClick` (custom, they open the calendar) or `Contact` (they open WhatsApp) → `Schedule` on `/book-a-call/thanks/` (pixel.js sends the event a page names in `<html data-pixel>`). For `Schedule` to fire, the calendar (Calendly) must redirect to `https://<site>/book-a-call/thanks/` after a booking: set it in the event type's "Confirmation page → Redirect to an external site".
- **Booking on Calendly** (owner, 2026-10-19: "people are sent to Calendly… and then they can also send us a WhatsApp message"): the free call is booked at https://calendly.com/sansara-media/business-strategy-call (`shared.lead.calendar_url`, English and Spanish). "Book your call" opens it with name and email filled in, after the Client Loop Check and after the contact pop-up; "Questions first? Write to us on WhatsApp" sits underneath. Pixel: BookingClick (custom) on the calendar, Contact on WhatsApp. Without a link in copy.md, WhatsApp is the main button again.
- **Share tags** (owner, 2026-10-19, from Meta's Sharing Debugger): every page now has `og:url` (its own address) and `og:site_name`, and `site.url` is `https://sansara-media.com` (it was still the netlify.app address, so the share image and the EN/ES links pointed there). `fb:app_id` is left out: it only matters for a Facebook developer app, not for sharing, the Pixel or ads.

## 2026-10-22: the form before anything else (the Check comes off)

- **Why** (owner, 2026-10-22): no leads since 15 October. The three real leads (4, 13 and 14 October) all came from Meta ads to `/client-loop/` and opened the short form straight away; since then the ads point to `/system/` and, since 19 October, every free-call button opened the Client Loop Check first. Owner: "revertir el quiz y pasar al formulario simplemente con el enlace de Calendly… mantendríamos los pop-ups… unas notas, cuéntanos tu caso, sería menos fricción".
- **Free-call buttons** on Home, The System and `/client-loop/` open the short contact pop-up again; after sending, "Book your call" opens Calendly with name and email filled in, WhatsApp underneath. The Check's files stay (`_partials/loop-check.html`, `assets/loop-check/`), only its include is off, with a note in each page on how to bring it back.
- **The scroll pop-up stays**, now opening the contact pop-up: same limits as before (about half the page, once more near the end after 45 seconds, never a third time in a visit, never once the form is sent, never over another pop-up). A page opts in with `data-lead-popup` on `<body>`: Home, The System, `/client-loop/` and (owner, same day: "la de client loop al mismo nivel") `/es/sistema/`, so the Spanish landing works like the English one.
- **"Tell us about your case and we'll look into it" / "Cuéntanos tu caso y lo analizaremos"** (owner's words): an optional text field in the contact pop-up, sent as `message`. Netlify keeps it with the submission and the notification email; the CRM doesn't read it yet.
- The System's copy no longer mentions the two-minute check (hero note, the call section's lead and small print went back to the call alone).
- **Chris's photo stays** (owner, same day: "pero podemos dejar la imagen de Cris, ¿no?"): the Check's portrait (`images/people/chris-check.jpg`) now sits in the contact pop-up on every page, a short band on top on a phone and the whole column beside the form from 760 px.
- **Two more Pixel events before the Lead** (owner, same day: "if it triggers a pixel, then I can have more events" to optimise a lead campaign): `LeadFormOpen` (custom) when a button opens the contact pop-up, not when the scroll pop-up opens on its own; `LeadFormStarted` (custom) the first time they type in it, scroll pop-up included. `content_name` is the button (`hero`, `header`, `scroll pop-up`…). To optimise on one, make a custom conversion from it in Events Manager. Renamed the same day (owner: "put loop check started in the talk to us button so I have it"): the button event is `LoopCheckStarted`, the Check's old first-step name, which Meta already lists, in place of `LeadFormOpen`.

## 2026-10-23: "Talk to us" on the call buttons

- Owner: "talk to us means that they can send us a message, and free call means that they need to show up". The buttons now say what they open (the short form with an optional message), and the call is the step after it (Calendly after sending). The hero, the closing band, the landing header and the site header say **Talk to us** / **Háblanos**; the hero's small line says "Free, no commitment. Book a 30-minute call if you like." / "Gratis y sin compromiso. Si quieres, reserva una llamada de 30 minutos." The call section, which explains the call, keeps a call button: **Book a free call** / **Reserva tu llamada gratis**. The pop-up title stays "Let's talk" / "Hablemos" (owner: "Let's talk está genial").
- **The hero's small line promises the assessment** (owner, same day: "talk to us and get your free assessment, is that bad or lying?"): not a lie as long as the assessment is the call, so the line says what it is: "Get a free assessment: on a 30-minute call we look at where you're losing clients and what to fix first." / "Llévate una evaluación gratis: en una llamada de 30 minutos vemos dónde pierdes clientes y qué arreglar primero." No written report is promised (that was the Check's).

## 2026-10-24: less friction after "Talk to us" (branch `fix/form-friction`, demo, not live)

- Owner: people press the button but don't continue; "show me a demo". On a phone the form went from 1,237 to 794 px tall:
  Chris's photo is a small portrait beside the title (the full column stays from 760 px); the WhatsApp number takes a
  country code chosen beside it (guessed from the browser's language) so a local number is enough, and lead.js sends it
  in international form; "What are you interested in?" is hidden where the page or button names the offer
  (`data-lead-topic` on the System pages); the note about their case opens from a link; the button repeats the page's
  promise ("Get my free assessment" / "Quiero mi evaluación gratis", `data-lead-submit`); a line about privacy replaces
  the required box (`privacy` = "notice"), to be confirmed by whoever advises the owner on legal matters.
- **Two steps, WhatsApp straight away, a client's words** (owner, 2026-10-25: "what can we do to increase the probability that people complete the form… do all of this"): the name first with "Next", then the rest under it (Enter on the name also means Next; without JavaScript everything shows at once); "Prefer WhatsApp? Message us" under the buttons, Pixel `Contact` (`lead pop-up direct`); the business coach's quote from The System beside the button, shortened with "(…)" and labelled "based on a client's message" as on the page.
- **No Pixel on a local copy** (owner: "show me before, without firing any pixel"): `pixel.js` gives localhost, 127.x and 192.168.x a silent `fbq`, so the dev server sends nothing to Meta.
- **Email required, WhatsApp optional** (owner, same day: "is the WhatsApp mandatory? I would put mail mandatory"): it was "one or both" since 2026-10-15. The email field is required and its hint says the call details go there; the WhatsApp label says "(optional)". A local copy keeps a test's own Pixel recorder (`pixel.js`), so the form tests still see the events while nothing reaches Meta.
- **Form steps to Hotjar, on the Client Loop landing only** (owner, same day: "for the client loop only"): `<body data-hotjar-steps>` on `/client-loop/` makes lead.js send Contentsquare page events: opened by a button / by the scroll pop-up, started typing, step 2, blocked by <field names>, sent, opened the calendar, WhatsApp instead, closed with or without typing. Nothing typed is sent. In Session Replay, filter by these page events to watch only the visits that opened the form.
- **Contentsquare loads from `assets/cs.js`** on the three System pages, which skips a local copy (localhost, 127.x, 192.168.x) like the Pixel, so testing makes no fake recordings.

## 2026-10-25: the hero says what we build

- Owner: "more than a sales funnel… we could be a bit more specific: done for you lead generation, page building, automated purchasing and booking, all integrated or pieces", then "option B". The System's subtitle: "We build your lead generation, landing pages, payments and bookings for you. As one connected system, or piece by piece." / "Te montamos la captación, las landing pages, los cobros y las reservas. Como un sistema conectado, o pieza a pieza." The line under it drops its "Done for you" (said above): "On the tools you already use, at a fixed price per package." / "Con las herramientas que ya usas y un precio fijo por paquete."

## 2026-10-26: the human look on the System pages (in review, branch feat/human-look)

- Owner, after comparing /client-loop/ with funnelarchitektinnen.de: "make it look less AI and more like them… get a picture and put it on the background", then, on the lab concept (/lab/client-loop-human/): "all these could be applied to the thing that we already have. Also the 1234", and "the info call, not sales call, is also good". Applied to the shared body of /system/, /client-loop/ and /es/sistema/; not live yet.
- **Hero:** a real photo of Chris at her laptop as the background (no more stage illustrations or moving band there), "Hi, I'm Chris." and a note by hand, three checks that restate the old "on the tools you already use, at a fixed price per package" line, and "An info call, not a sales call." beside the button.
- **The 1 2 3 4:** "Imagine instead" becomes four numbered stages in the Loop's order, each with its illustration (from the hero), the pain crossed out, the ending underlined, how and the value line. Replaces the flip cards. Under it, what we build as dotted tiles (the hero's band).
- **Headings** heavy Hanken with the italic phrase in Newsreader, underlined by the pen; the small labels over headings are handwritten (Caveat, now a brand font, `--font-hand`) instead of tracked capitals. The advice in "They tell you" is crossed out by the pen. Script: `assets/sy-hand.js` (Rough Notation, already approved).
- **Objections** ("I could do this myself", "I already have followers") as two boxes with an "Honest answer" sticker; the quotes taped on and a little crooked; a handwritten nudge over the fit lists; Chris's photo and the "info call, not a sales call" box beside the call button.
- To decide: whether "Meet the founders" keeps the current photo of both founders; a real one taken in their own space would match.
- **The call section as in the lab** (owner, same day, on the lab screenshot: "this is nice"): the polaroid of Chris on the left; on the right the heading, the lead, what you leave with as a checklist, the info-call box and "Talk to us" (the hero's button). The eyebrow, the numbered outcome cards and the "yeah, that's me" line are gone from this section; their copy stays.
- **The 1 2 3 4 is the way we work together, and the price is on the page** (owner, same day: "there is redundancy between Imagine instead and How it works… the 1 2 3 4 could be used like they do", her four steps, The Foundation at €2,500 with its list, and her reference picture of their "Unsere Methode" chart). "How it works" drops the five sliding Loop steps and shows the four steps as a method chart (dark panel, "Our method." badge, four boxes in a zigzag on one line; down the left on a phone), with new icons (call, map, build, key). Step 1 is named "A free call", because the Client Loop Check is off since 2026-10-22. "Imagine instead" keeps the four stages without numbers. A new price section, The Foundation €2,500 and everything included, sits after How it works. The build gives lists an unpadded number, `@n`.
- **Shorter page** (owner, same day): the film (VSL) is off ("kill VSL": no visitor watched 15 s of it after 22 Oct); "Imagine instead" and "What we build for you" are off ("is it really necessary"), as the tiles promised more than the package; the dashboard photo is off; "A real business" is off (its quote repeats the WhatsApp message at the top); "Meet the founders" is off ("since we have Chris at the end"). Copy stays in copy.md for each. The package is called **Sansara Client Foundation**, the same in both languages; support is **30 days** after delivery; the visuals are "for your page, ads or content"; each included item has its own icon (new: search, pen, image, ticket).
- **A happier Chris by the call button** (owner, same day: "make her less sad"): the polaroid is her laughing photo (`chris-laughing.jpg`) instead of the one leaning on the desk.
- **The form shows Chrissy laughing** (owner: "she looks pretty and will be stop scrolling"): the "Talk to us" pop-up on every page uses `chris-laughing.jpg`, with a face crop for the small round photo on phones.
- **A bright hero** (owner sent DSC00741, Chrissy smiling on the phone at her laptop): the System hero turns light. On a wide screen the photo fills it with her on the left and the words on the white wall on the right, under a soft cream wash; on a phone she is on top and the words follow on cream. The hello says **"Hi, I'm Chrissy."** / "Hola, soy Chrissy." (owner: "I'm Chrissy").
- **The moving band is back** (owner: "bring them, it's dynamic"): the nine services and "WhatsApp compatible" run under the hero, full width, without rules, their ends fading out. The hero takes the page's own colour and its photo fades into it at the bottom; the band then fades into the lighter quotes section, so there is no hard edge (owner: "the gradient, as in the rest of the page").
- **"Why a loop" loses its intro** (owner, same day: "remove", on the "Value doesn't leak in the pipes" block): the section opens on the two objections.
- **The price card laid out wide** (owner, same day: "the offer has some white space, perhaps rearrange the icons"): price and name beside the pitch and the button, a dashed line, then "Included" as icon cards, three across on a wide screen, two on a tablet, compact rows (icon beside the words) on a phone.
- **The offer card: flexible payment and "much more"** (owner, same day): a dark banner across its top, "Flexible payment. Ask us how." (no terms given, so it only invites the question), and under what's included a box, "There's much more we can do." with the services of the band (lead generation, automations, email and WhatsApp follow-up, your own CRM) and a "Just ask" link that opens the form (source "price: more").
- **Support tickets are valid for 3 months** (owner: "the support ticket is valid for 3 months"), in the list and in step 4.
- **Who it is for:** the hero line says "For coaches and business owners with paying clients" / "Para coaches y dueños de negocio que ya tienen clientes" (owner, same day).
- **The package is called Sansara Loop Starter** (owner, same day: "the name, slightly more catchy", then "Sansara Loop Starter"), the same in both languages; it was Sansara Client Foundation.
- **"Two Loops, for example" is off** (owner, same day: "that is what is included and what we could do, that's all"): the offer is the Loop Starter and the "much more" box.
- **Ad management is one of the extras** (owner, same day: "we just put ad management in the section we could do"): the "much more" box starts with it, no price on the page.

## 2026-10-29: book straight on Calendly on /client-loop/ (branch `feature/calendly-direct`, local demo, not live)

- **Every call button on the landing opens our booking pop-up with Calendly inside** (owner, same day: "in the pop-up, I feel it's nicer"): the form's frame and Chrissy's photo, the title "Pick a time for your *free call*", "30 minutes, free. An info call, not a sales call.", Calendly showing only the calendar, and "Questions first?" under it. No form first (owner: "click the button and choose
  your time"). The buttons say **Book your free call** (`pages/client-loop/copy.md`, section Booking); /system/ and
  /es/sistema/ keep "Talk to us" and the form. The scroll pop-up is off on the landing. If Calendly can't load, the form opens.
- **Lead after the booking** (owner: "the lead goes after booking the call", "we keep lead"): Calendly's embed tells the
  page when a time is booked (`calendly.event_scheduled`); the page sends **Lead** and **Schedule** (content_name
  "calendly booking"), once per booking. Opening the calendar stays **LoopCheckStarted** with the button's place.
- **Questions first? Write to us on WhatsApp** under the hero and closing buttons, with the message "Hi Sansara, I'd like
  to know more about the free call."; a tap is **Contact** ("booking page").
- The ad origin (utm_source, utm_campaign, utm_content) goes into Calendly as UTM, so each booking shows which ad it came from.
- Why (same day): since 16 Oct one form submission in total; Dom (13 Oct) came through the form, then WhatsApp.

## 2026-11-02: a calmer hero with both founders (System pages and /client-loop/)

- Chrissy found the hero still cluttered. Owner: remove **"Built for you. You never touch the tech."** from the checks
  (EN and ES) and the **"See how it works"** link under the buttons. Their copy stays in `copy.md`.
- The photo is now **both founders at a laptop** (from Magnific, `founders-laptop-*.jpg`), and the handwritten hello
  is **"Hi, we're Miguel and Chrissy."** ("Hola, somos Miguel y Chrissy."; first tried as "I'm Miguel. And I'm Chrissy."). It is a generated image, not a photo taken in
  their space, so the pending item "a real photo of both founders" stays open.
- Desktop: the photo takes the left side only, moved so Chrissy stays whole and sharp next to the words; no fade on the left (it starts at the screen edge), only
  falls on Miguel's side, at the left (owner: "blur the guy, not the girl", "move the whole picture"). The
  "building your Loop" note moved onto the wall above them.
- Same day: a light layer of the page's sand (30 %) over the photo, on phone and desktop, so it continues the beige and
  the image's softness shows less (it was generated at 1344 px; a 4x upscale waits for Magnific credits).

## 2026-11-02: "What have you already tried?" before the honest fit (System pages and /client-loop/)

- Owner: redo "This is for you / not for you", inspired by the "Audience and outcome" section of a site she liked
  ("What have you already tried?", eight tiles). Built as a dark band before the fit: Chrissy's former hero photo with a
  handwritten "sound familiar?", eight tiles of what our leads told us they had tried (Confluence, Loop Starter buyer
  personas; no names on the site), and the turn "None of it was wrong. It was never connected." Tiles carry the tick,
  not numbers: what you tried is not a sequence. Two columns, also on phones.
- The fit lists were rewritten in the personas' situations and shortened (four yes, three no).
- It replaces the backlog idea of the same section on Home: it belongs where the ads land.
- Same day, later: the band moved into the place of **"The real problem"** (its copy stays in copy.md), and the tiles
  became callouts in two parts, what you did and what happened (owner: "if you build your things with AI and wonder why
  it doesn't work, if you have freebies and they don't convert"). The AI card is the owner's own angle; the rest come
  from the leads.
- Same day, evening (owner, after comparing with the reference's own section): **an open question to reflect on, not
  teasing.** The cards name only what you did ("Ran ads, on and off"); the reader can tick them (`sy-tried.js`, nothing
  stored), so the photo note is "tick yours" and the heading is the only question. The message is the owner's: "you may
  have tried one, several, all or none, it doesn't really matter", then three ways to start, joined by a handwritten
  "or": improve what's there, build it from zero, try what you haven't yet; then "Let us show you how easy this can be"
  to How it works. "None of it was wrong. It was never connected." was dropped (owner: "I don't think that's the right
  message"). The short line under each way to start is ours, for the owner to confirm.
- The cards and the photo take the comic look of the price and objection boxes (owner: "the other squares have a
  comic effect"): ink border, square corners, hard shadow; the shadow is orange because ink does not show on the dark
  band, and a ticked card is pressed into it. Proposal with the live section beside it: Design canvas "What have you
  already tried? · Proposal".

## 2026-11-03: the booking calendar is built ahead of the tap (/client-loop/)

- Owner: "include also this calendar thing to take less time to load" (backlog, 2026-11-02). Measured before, cold
  cache, tracking blocked, a phone with 4x slower CPU: 24–26 s from the tap to the days on 4G, 31–35 s on slow 4G,
  however long the visitor had read, with only Calendly's faint grey dots on screen meanwhile.
- **Built ahead:** once the visitor shows they are staying (a scroll, a touch, a key, or 4 s on the page), `lead.js`
  loads Calendly and builds the calendar inside the closed pop-up, with the ad's utm. A quick bounce downloads none of
  it. A closed `<dialog>` is display:none and Calendly draws nothing there (no days after 30 s), so while closed the
  pop-up stays laid out but transparent, unclickable and `inert` (`.is-warming`).
- **Our loading state:** "Loading the calendar…" with three orange dots stays over the calendar until Calendly says the
  days are there (`calendly.event_type_viewed`, or the frame's load plus 2.5 s); after 8 s with the pop-up open it adds
  "Taking a while? Write to us on WhatsApp instead." If Calendly's script can't load, the form opens, as before.
- Measured after (single runs): read 30 s before the tap, the days are on screen 4.5 s after it on 4G, 12 s on slow
  4G; read 8 s, about 15 s on 4G (the calendar is still being built). Most of the wait is Calendly's own page on a slow
  phone; the earlier the visitor shows interest, the more of it is done before the tap.
- Privacy: Calendly now loads for visitors who stay but don't open the pop-up. It sets its own cookies inside its
  frame, so it belongs in the cookie consent still open in the backlog (section 1).

## 2026-11-05: step by step on the English System pages, step 1: hero, button, band (branch `feature/hero-button-band`, not live)

- Earlier the same day the whole of the owner's spec ("/system/ page · Copy and design spec", v1) was built on the English
  pages and she took it back on sight: "the design that I had was way better… we need to just do small gradual
  increases". That attempt is parked in one commit on `feature/client-loop-calm` (not for merging) and holds the pieces
  still to come (tick replies, How it works words, the new offer section she liked, objections, FAQ). From now on: the
  page as it is, one change she names at a time.
- **Step 1, in her words:** "Change the hero. Multicolor button… remove this 'An info call, not a sales call', it's a bit
  too much. And then the banner below, keeps rotating, and give it some branding like boxing, horizontal lines."
  - **Hero words** (English): eyebrow "For coaches, therapists and course creators who already have paying clients",
    headline "The one sales funnel your coaching business *actually needs.*", subtitle "**Done with you, live in under 4
    weeks.**…" (done WITH you: "it's actually DWY"), three checks. The headline is longer than the old one, so on these
    pages it is set a little smaller and wider (60px at most, was 76px): the hero is no taller and the button stays in view.
  - **The handwritten note beside the hero button is gone**; under the button one small line, "Not a sales call. We show
    you where clients leave, and whether this is the right next step.", in the place of "Get a free assessment…". The
    note stays beside the price and call buttons.
  - **The call button** (every `.btn-primary` on `/system/` and `/client-loop/`, `body.sy-en`): three warm colours,
    apricot to coral to terracotta, with a glow, ink words, an ink arrow (`--grad-flash`). Same size and words as before.
    The floating button is unchanged.
  - **The band** still moves; it now says who this works for (six lines, copy.md Works) and sits between two ink lines,
    with "This works for" as an orange sticker on the top line.
- Spanish untouched: the shared body shows the new pieces only where the copy has them (`hero.subtext`, `works.items`);
  `/es/sistema/` builds to the same page as before.
- Checked: `npm run verify`; hero and band rendered at 1440 and 390.
- **Same step, after the owner looked at it on a wide screen** (screenshot, about 2170px wide: "properly, centred… I would
  remove the ticks actually"): the three checks are out of the hero (kept as a comment in copy.md), and on screens wider
  than 1440px the hero's words move right with the screen until they sit in the middle of the space beside the photo
  (they used to stay in the middle of the page, half over the photo, with the right third empty). At 1440px and below
  the hero is where it was. English pages only.

## 2026-11-05: step 2, the words of "What have you already tried?" (same branch, not live)

- Owner (a text she sent, "that section already looks good, so this is text only"): each card keeps its short label and
  gets one calm line under it once ticked; a ninth card, "Hired different people over the years" (marked optional: taken,
  she had asked for it earlier, it sits alone in the last row); the turn gains "They all share the same gap: nobody
  decided which offer leads and built one path around it."; "Build it from zero" is "Build what's missing". The band,
  the photo, "tick yours" and the cards are as they were. The short line under "Build what's missing" is still "Nothing
  in place yet is a clean start.", for the owner to check.
- English only: the shared body shows a reply only where the copy gives one; `/es/sistema/` builds to the same page.

## 2026-11-05: step 3, the offer section (same branch, not live)

- Owner: "also the offer part". The offer section she liked in the first build ("the offer is nice… the offer part is
  very clear") takes the place of the white price box on the English pages: heading and intro in the middle of the page,
  five outcomes beside one dark price card ("From €2,500", "Fixed before we start."), what's included as four plain
  lists (four across, two and two, or stacked; never three and one), "You carry none of the risk" (we keep working
  until a stranger can book or pay; the price doesn't move), "Not included", "Do I need ads?", a call button, and one
  line on what comes after the Starter.
- New promises now on the page, all from her spec: the guarantee, "From", the launch kit, testimonial coaching,
  reminders, two rounds of changes, the 24-hour written quote for bigger projects. No longer shown on the English pages:
  "Flexible payment. Ask us how.", the nine tiles, "There's much more we can do."
- Left out, still in brackets in the spec: "[Split into 2 payments.]", four bracketed inclusions, and the refund card
  ("We refund everything except €[X] for that session"), which needs the amount.
- English only: the shared body shows this section where the copy has `price.outcomes`; `/es/sistema/` keeps the white box.
- Same evening, on seeing steps 2 and 3: the handwritten note on the tried section is "click yours to discover" (owner:
  "click on the tabs to discover"; it was "tick yours"), so readers know a click shows a line. From the offer's
  "Strategy and offer" list, "The decision on which offer leads, and how the rest is bundled" is out (owner: "maybe some
  coaches already know which offer they want to push and it feels a bit strange"). The same idea still stands in the
  offer intro, outcome 2 ("One offer will lead.") and the tried section's closing line; she has not asked to change those.
- Same evening: the block under the objections ("So we don't sell you pipes…" beside "And the part that surprises people:
  *we build it to not need us.*") is off the English pages (owner, with a screenshot: "remove"). Its words stay in
  copy.md as a comment; the Spanish page keeps it.

## 2026-11-06: three small fixes on the English System pages (same branch, not live)

- Owner: "the text seems to swipe too fast": the band under the hero takes 65 seconds for one pass (it was 27), about
  48px a second, less than half of before.
- Owner: "remove the text below book your free call": nothing under the hero button now (no handwritten note, no small
  line); "Questions first? Write to us on WhatsApp" stays on the landing. The same small line still sits under the call
  button at the end of the offer section.
- Owner: "a small defect… some red thing, tip on the left of the button": the gradient started inside the button's 1px
  transparent border and repeated under it, so a sliver of its last colour showed on the left edge. Fixed with
  `background-origin: border-box` on every call button.
- Owner, showing the reference page's list ("more related to business outcomes… put a couple of them or refine the ones
  we already have"): in "What have you already tried?" the replies to "Ran ads, on and off" and "Hired different people
  over the years" name the business outcome (no-shows, few sales, uneven months; inconsistent brand and results), and a
  tenth card is new, "Had a funnel that used to work". Our wording, calm as she asked on 5 Nov, for her to confirm.
- Owner: the band under the hero is shorter and aimed differently: Agencies, Consultants, Coaching programmes,
  High-ticket offers, B2B lead generation, Coaches with many offers, Anyone burned by a funnel before. The hero's line
  above the headline still says "For coaches, therapists and course creators who already have paying clients"; she has
  not asked to change it.
- Owner: "remove the WhatsApp button" (after one was tried beside the call button): the landing's hero has no WhatsApp
  at all now, neither the button nor the text link "Questions first? Write to us on WhatsApp" that sat under the call
  button since 29 Oct. The closing band and the booking pop-up keep theirs. Worth watching: that link was added because
  leads wrote on WhatsApp before booking.
- Owner, reading the offer's four lists aloud: two **one-on-one** strategy sessions (no names); the offer review "after
  interviewing you and studying your offer"; testimonials collected and written up, "if you don't have any yet, that's
  okay too" (no "coaching", no "2–3"); **5** offer graphics (were 3); "Reminders, DM replies or similar automations";
  the launch kit is bio link, 3 story frames and a DM reply (the message to past clients is out); a **one-on-one**
  closing call. She asked what a launch kit is: the name stays in that line, in the price card ("Launch kit and a
  stranger test before you go live") and in "Do I need ads?", for her to keep or rename.
- **The call button is flat ink again, without the arrow** (the owner's partner, 2026-11-06: "a flat colour like it was
  before… remove the arrow"). The three-colour gradient of 5 Nov and its tokens are gone. On the dark price card the
  button is cream, like the one on the closing band. The floating button keeps its arrow (on a phone it is only the arrow).
- "What have you already tried?" has one plain line over the cards, "Click the ones you've tried to see what usually
  happens." (owner: "a small call to action… because they are relatable"); the handwritten "click yours to discover"
  by the photo stays.
- Owner, 2026-11-07, on the handwritten "building your Loop, so you don't have to" over the founders' photo: "barely
  visible". Same words, place and colour; bigger (34px, was 26px) with a soft cream glow behind the letters and the arrow, so the
  thin orange hand reads on the busy photo. The floating "Get in touch" button was checked: it slides in after the hero.
- Owner, 2026-11-07, later the same morning, after the release: the note was changed to "building your sales funnel, so
  you don't have to" and released bigger (release 2026-11-07). Seeing it live: **"it's ugly, it's big, it doesn't fit"**.
  The handwritten note and its arrow over the founders' photo are removed, on every System page (English, the
  /client-loop/ landing and the Spanish /es/sistema/, which shares the body), with their CSS. "Hi, we're Miguel and
  Chrissy." stays.
- Owner, 2026-11-07: **"One or two clients pay for it" is out** of the price card ("remove the one or two clients… keep
  the funnel"). It read as a promise of clients, which the page elsewhere refuses ("We don't guarantee sales"). The card
  line is now only "You keep the funnel." Emilia must not say it either.
- Owner, 2026-11-07, asked whether the phone and the email are mandatory on the landing: **"phone"**. On /client-loop/
  the form's phone (the WhatsApp field) is now required and labelled "WhatsApp"; the email stays required (the call
  invite goes by email). Other pages keep "WhatsApp (optional)". The form only shows there when Calendly does not load;
  the phone on the Calendly booking form itself is a setting in Calendly, not in this site.

## 2026-11-10: the lead pop-up asks for details and promises a same-day reply (every page; live 2026-11-10)

Owner, 2026-11-10, from a reference form she brought (a Spanish coach's opt-in page: small label, title, one line with
an immediate promise, name, email, phone, one qualifying question): "deberíamos pasar a déjanos tus datos y te
contactamos", then "come back to you within the working day", "Talk to us está lo mejor… nombre y email. Y WhatsApp.
Y que pongan el canal preferido", "the how should we get back to you goes first… depending on what they select, it is
the field it's enabled", "another field like website, Instagram", "the note should appear directly", "I will remove
the testimonial", "most people hear from us in less than 1 hour", "if you prefer, you can reserve the appointment, on
the link at the bottom", button "Send, we'll reply today".

Why: the Pixel (browser events, 13 Oct to 10 Nov) showed the step after the click as the bottleneck: the form first
(22 to 28 Oct) had 15 opens, 4 started typing, 0 sent; Calendly direct (29 Oct to 10 Nov) had 30 opens and 5 bookings,
but Meta attributed one booking for €146. The form had never run with a real budget (€6 to €30 a day; the only €50+
days were Calendly direct). The instant forms in the same account give leads for €1 to €8. So: the form as the main
path, the promise moved from "pick a time" to "we reply the same working day", and the test at €50 a day for 7 days.
A chatbot saying "we contact you instantly" was considered and rejected (a bot's reply is not contact; "Honesty over
hype"). The promise obliges: a first human answer within the hour in working hours.

What: see `RELEASES.md` 2026-11-10. Supersedes 2026-10-29 (Calendly direct on the landing; `data-lead-calendar` on
`<body>` brings it back), 2026-11-07 (phone required on the landing: now only when WhatsApp is the chosen channel),
2026-10-25 (the testimonial beside the button, the "Prefer WhatsApp?" line). Confluence: "Web · Decision · Lead form:
leave your details, same-day reply (2026-11-10)".
- Owner, 2026-11-30: **a page for the monthly consultancy, on the System page's design** ("compare with our system page,
  can be very similar", then "build the offer with what you know for my consultancy"). She had compared the consultancy's
  HTML draft with a competitor's page and found hers "a bit more AI"; the System page already has the things that page
  lacks (the founders' photo, the handwritten hello, the tick cards). Built as a DRAFT at `/consulting/monthly/`
  (`pages/pocket/`, body `_partials/pocket-body.html`), from the System page's own sections and classes, no new CSS:
  hero, band, a slot for the video (VSL Run 4, PENDING until recorded), "What have you already tried?" with the things
  Growth buyers say they tried, the method chart, the three stages ("made for the middle", her wording: "the sweetest for
  them. Still, we can talk"), the offer with one price card, the Vault under "Together with our support, you get the
  Sansara Vault" (her wording), the two "Honest answer" boxes, the honest fit, how starting works, FAQ, closing band.
  **Not linked from the menu, noindex, and the form never opens by itself on this page.** No client messages: no client of
  this offer has given written permission.
- Owner, 2026-11-30, while it was being built: **"Book your free trial"** and a charge afterwards. The draft says "Start
  your free trial", 7 days free, then €400 a month. **Open with Miguel before it ships:** the trial length (7 days, or
  the full month she mentioned), €400 flat or "from", the payment step that takes the card and starts the trial (today
  every button opens the contact form with "Consulting" preselected), the offer's name, and the video script (Run 4),
  which still says "pay your first month, full refund in 7 days".

## 2026-12-10: the System pages, website vs. what we do, phones and the form first (local only, not live)

- **Testimonials as WhatsApp phones** (owner: "one of the phones with the WhatsApp with the testimonials… so it makes
  less AI", like the consultancy page). "What our clients write to us" keeps both messages and their notes, now inside the
  phone frame of /consulting/monthly/ (faq-chat.css, loaded before system.css on /system/, /client-loop/ and
  /es/sistema/). The status bar shows each message's own time; on a phone the two sit in a row you swipe.
- **"So you're building me a website?"** right under the testimonials (owner, 9 Dec: "just below the testimonials, a
  small section, please no AI slop, of what is this and what it is not"; her lines "we are not website builders" and
  "the website is the envelope"). An "Honest answer" box (answer, "What it isn't" in three lines, "The page is the last
  step, not the first.") beside a phone with her use case of 10 Dec: a coach who wants a high-ticket offer launched in
  four weeks, with copy, a landing page and the funnel, and sales calls with people who fit; our reply, and "You leave
  with". English only. All words are a draft for her: copy section Website in system/copy.md.
  **Open:** the use case asks for "compelling copy", but step 3 of the offer says "you write, and we review it twice",
  and the reply says so. If the System now writes the copy, step 3, the included list and the reply change together.
- **The form first, the calendar second** (owner: "people still like some chit chat… leave us your data, or you can
  book your call here directly. But first, the form"). On /system/ and /client-loop/ every button opens the form,
  "Leave us your details and we'll write to you for a first chat."; under it "Or book your call here directly" opens
  the booking pop-up with Calendly in the same frame. `<body data-lead-first>` + lead.js; the Booking copy moved from
  client-loop/copy.md to system/copy.md without `button:`, so the landing's buttons say "Talk to us" again (they said
  "Book your free call" and opened Calendly from 29 Oct). Other pages keep their form as it was. Calendly now also warms
  up on /system/ for visitors who stay (as on the landing since 3 Nov).
- **Checks run** (owner: "run the two skills, like Impeccable"): Impeccable's detector 44 findings before, 47 after (new:
  WhatsApp's own grey, bubbles read as cards in a card, the box's hard shadow, all known; the one real one, a lone word,
  fixed). Kowalski's animation review: the form→calendar switch replayed the whole entrance and flashed the backdrop, so
  it now swaps inside one frame (`.is-swap`). Its other findings are proposals, not applied.
- **Lab: /lab/system-impeccable/** (owner: "sort out the things Impeccable flagged and make a version improved"). Same
  body and words as /system/, only lab/system-imp.css: the orange italic ending ("the stress on the last words", in her
  words) kept in the hero and the closing band; elsewhere the stress words keep their serif, orange and pen line, set
  upright (owner: "you keep the stress words on the different font, no?"; first try had them in the heading's letters);
  a step darker on the menu link, the WhatsApp link in the form and the footer titles; no lone last words; three
  paragraphs held to ~65 characters. Detector: 46 → 23, the rest being her choices (shadows, cream, band), the two italic
  headings kept, WhatsApp's grey and the bubbles. Waiting for her to pick what goes to the real page.
- **A third phone: Alice's video recommendation** (owner: "the screenshot of Alice saying how much she recommends us,
  below network marketing"; "the client does"). The last frame of our subtitled edit of her WhatsApp video (8 Dec,
  1:16), shown as a video message, with "So: my warmest recommendation." under it. She is a consultancy (Kickstarter)
  client, not a System client; "network marketing" is the owner's word for her niche. Copy section Quote 3.
- **Our Instagram under the phones** (owner: "I would also link our IG"): "More from us on Instagram: @sansaramedia".
- **The testimonials follow "This works for"** (owner: "we will order the testimonials… Atomic Funnels… with the
  testimonials, they mention something on their list of things"). Atomic labels each case study with the kind of
  client from its "This Works For" list (our band was built from that list on 6 Nov). Each phone now carries the band
  item it proves, as a ticked word between two ink lines like the band, and the phones follow the band's order:
  Therapists (the therapist), Network marketing (Alice), Anyone burned by a funnel before (the business coach, "after
  working with many agencies… spending a lot of money"). "Therapists" and "Network marketing" were added to the band so
  every tag is on it (**to confirm**: "Network marketing" in a list of who it works for is a positioning call). Alice's
  chat header now shows "WhatsApp" like the others. The Spanish page is unchanged. The research is on Confluence,
  "Competitor reference: Atomic Funnels" v3 (14417921), §10–12.
- **WhatsApp phones a bit more native** (owner: "the WhatsApp, we make it a bit more native with some icons of rockets
  and so on"). On the System testimonials and the consultancy's "Real situations": a "Today" chip over the chat, one
  emoji reaction under a message (ours, never inside a client's words: 🚀 therapist, ❤️ Alice, 🙌 business coach; on the
  situations 🔥 🚀 🙌 🎬 👀 🔧 🧭, one per case), and the clip and camera in the input bar; the situations got the input
  bar the testimonials already had. `day`, `react` and `placeholder` in the copy; delete a line to drop it.
- **Lab: /lab/tried-game/** (owner: "instead of tapping the things they already tried, they grab things on a table and
  drag them into the trash or into the money… like a game… and then send to us"; "they stay longer on the landing page
  and it's interactive"). The ten "already tried" cards lie on a table; the visitor drags each into the bin (didn't
  work) or the jar (worked), or taps it and chooses; the System's own "what usually happens" line shows after each;
  "Send it to us" opens the form with the sorted table in the note and in the hidden "answers" field. On a phone the
  bin and the jar stay at the bottom of the screen. Words in lab/copy.md (section Game), all drafts. Not on a real page
  until she picks where (the System page, or the consultancy page, where the section was dropped in v3).
- **lead.js: a note that already has words opens by itself** in step 2 of the form (for the game's table). Before, the
  note row could also reappear over a note already opened when the form was reopened; now both follow one rule.
- **VSL** (owner, later: "my offer is a coaching offer, not really the funnel build, I will try a VSL first"): read as
  the consultancy's VSL (Run 5, written) going first. The System's VSL skeleton is on Confluence, "VSL · Run 6 · The
  System (Loop Starter) · DRAFT" (27295745), waiting, with her line at the top. To confirm which she meant.
- **Lab: /lab/tried-game/, second round** (owner, same day):
  - **Four boxes** in her words and order: "Didn't work at all", "Worked a little bit", "Worked excellently", "I never tried".
    They replace bin / haven't tried / jar. Icons: a bin, a jar with one coin, a money bag, a bulb.
  - **The cards move** ("if they are moving and people need to fetch them and put them into the baskets").
    - They drift slowly round the table and bump into each other.
    - A card stops while the pointer is on it, while it is focused and while its choice is open.
    - Only with motion allowed; with reduced motion the table lies still.
  - **"Drag the items into the boxes."** is the instruction.
  - **Buttons:**
    - Under the table: "Send to us" (her first of "send to us, talk to us, send us").
    - In the pop-up: "Send it to us".
  - **The pop-up.** When the table is clear ("a new pop-up needs to appear… share and send it to us"), a pop-up
    titled "Share it with us." shows what went where (no score) and opens the form with the table in the message.
  - **New card about money** ("more qualifying about the money, like spend plenty of money on an agency or on ads"):
    "Spent plenty of money on an agency or ads", in place of "Paid an agency for leads". Its reply is a draft.
  - **Atomic figures** sit on four cards (freebie, webinar, ads, high ticket) with the source named. They are unchecked:
    find the original source before this goes on a live page.
  - **Meta pixel custom events:**
    - TriedGameStart;
    - TriedCardSorted {content_name, bucket};
    - TriedTableCleared {counts};
    - TriedSendClick {sorted, total, from}.

    They are for audiences and insight only: ads stay optimised for Lead or a booking. The pixel is silent on localhost.
  - Still a lab page: where it goes (the System page or the consultancy page) is hers to choose.
- **Lab: /lab/tried-game/, third round** (owner: "implement everything with the things that we have seen in Impeccable…
  each bucket a small colour grading, because they are all brown now"; "can we have a pixel if people interact with it?"):
  - **Impeccable.**
    - The page takes body.imp and lab/system-imp.css, the same fixes as /lab/system-impeccable/: stress words upright,
      footer titles a step darker.
    - The title's "already tried?" was orange-dk on the brown band, too dark to read (a real contrast fault from
      system.css). It is now orange.
    - The detector went from 19 flags to 16. What is left are her choices: hard paper shadows on the 15 cards, and cream.
  - **One tone per box**, graded from dull to bright: ash for "Didn't work at all", gold for "Worked a little bit",
    orange for "Worked excellently", peach with a dashed edge for "I never tried". The same tones mark the choice
    buttons, the reply line and the pop-up's four lists. Tokens only (gold, orange, peach, mixes of on-dark and ink).
  - **Pixel.** TriedGameView (the table came into view, once) and TriedGameStart {how: drag | tap | key} (the first
    touch of a card, once) join TriedCardSorted, TriedTableCleared and TriedSendClick. They are for audiences only.
- **System page, next version in the lab: /lab/system-impeccable/** (owner, after the list of her own choices that read
  as AI: "you can do 1 to 3. The serif font, you can change it… we don't need to correct everything, but maybe a little
  bit"; "we're changing the System here… add the game also").
  - **1. Soft shadows.** The hard block shadows (price, objections, the four steps, the price card, the game's cards)
    become the site's own soft shadow (--shadow-float). The ink edges stay.
  - **2. Upright stress words.** They stay orange and in the serif. Italic only in the hero and the closing band (from
    the first round).
  - **3. No label above a heading.** The handwritten "How it actually works", "The Loop Starter", "Good questions" and
    "One free call" are hidden; "Loop Starter" stays on the price card. The game's "clear the table" and "table cleared"
    are hidden too. "For coaches, therapists and course creators who already have paying clients" moves under the
    hero's button. Kept: "Hi, we're Miguel and Chrissy.", "be honest with yourself here", "Honest answer", the photo notes.
  - **Serif: Besley** (a sturdy Clarendon with real italics) in place of Newsreader, which Impeccable lists among
    overused faces. The files are in pages/_assets/lab/fonts for now.
  - **The game replaces the tick cards** on this version, through _partials/tried-game-play.html (shared with
    /lab/tried-game/) and game.on in lab/copy.md. The turn, the three ways and "Let us show you how easy this can be"
    stay under it. The floating "Get in touch" button hides while the game is on screen (on a phone it sat on a box).
  - **Impeccable:** /system/ 46 flags, this version 7. Left on purpose: the hero and closing italics, WhatsApp's greys
    and bubble, the cream background, the moving band.
  - **Not changed:** /system/, /client-loop/ and /sistema/ render exactly as before.
  - **To make it live:** the rules go into system.css, Besley into brand/fonts + tokens.css, the game copy into
    system/copy.md. One step, once she says so.
  - **Learned:** a section in lab/copy.md replaces the borrowed section whole; it does not add keys to it.

## 2026-12-13: "Your part" on the Loop Starter lab page (local only, not live)

- Owner (a text she sent, then: "it's for the Starter Loop with the bouncing elements"): **what the client does, in three
  steps**, under "Live in four weeks. *All you have to do is:*": 1 Tell us about your business, 2 Fill in your page, with
  us, 3 Say yes, and go live, five lines each, and under the cards "About seven hours of your time, across four weeks."
  Her words as sent, nothing reworded: lab/copy.md, section Part.
- **Where:** only on /lab/system-impeccable/ (the version with the moving cards). It stands in the place of "How we work
  together: the four steps" (our placement, to confirm: two lists of steps one after the other would repeat each other);
  the link "Let us show you how easy this can be" lands on it. /system/, /client-loop/ and /es/sistema/ keep the four
  steps and look exactly as before (the body shows "Your part" only where the copy has `part.title`).
- **Look:** nothing new. Three of the white cards of "What's included" side by side (one column on a phone), the
  offer's orange number beside each step's title, her bold words in ink, the time line under the cards. "Your part"
  above the heading is in the copy but hidden on this version (no label above a heading, 10 Dec). Rules: lab/system-imp.css (8).
- **Not settled: the new words and the rest of the page disagree in four places** (shown to her, nothing changed):
  - one 90-minute kickoff call "with both of us" here; "Two one-on-one strategy sessions" in What's included and "In two
    strategy calls" in the website phone;
  - "you fill in… one copy session together" here; "you write, and we review it twice" in the website phone (and in the
    four steps on the real pages). This is the copy question left open on 10 Dec;
  - "No juniors, no tickets" here; "Five support tickets over three months" in What's included;
  - "Live in four weeks" here; "in under four weeks" in the hero and the offer intro.
- **Also for her:** "Everything in your name" is a line in card 3 (prospects ignore it, and it is already on the page
  four times); whether the WhatsApp group is now part of the offer (left out in brackets on 5 Nov) and belongs in What's
  included; whether "about seven hours" counts the free call and the closing call.
- Checked: `npm run verify`; the section seen at 1440 and 390. Impeccable and Kowalski not run yet (a video render was
  using the laptop).
- Same day, on seeing a reference's "Your part" (dark, gradient text, placeholder pictures; judged a template look, its
  structure good) — owner: **"icons in this section, no? And maybe we can put approximate weeks."**
  - **Icons:** one of the page's own line icons at the top of each card, over a dashed line: speech bubbles (Tell us),
    the pen (Fill in your page), the key (Say yes, and go live). `icon` in lab/copy.md, section Part.
  - **Weeks:** a handwritten note in the card's top right corner (`when`). The split of the four weeks is hers to give
    and is nowhere on the page, so the three values are PENDING and the notes stay empty. Shown to her as a preview
    only: Week 1 / Weeks 2 and 3 / Week 4 (our proposal, not in the copy).
- Same day, after the lab version — owner: **"can we have a preview in the landing"** (read as: show it on the landing
  itself; no upload). "Your part" moved from the lab to the real pages, locally: its words to system/copy.md (section
  Part, before Price), its rules to the end of system.css. It now shows on **/client-loop/ and /system/** (they share
  the body) and on the lab version; /es/sistema/ keeps the four steps. On the real pages it wears their look: the
  handwritten "Your part" above the heading and the italic orange ending. To take it off, delete the section Part.
  **Not for release as it is:** the four disagreements above and the three empty week notes come first. Nothing
  committed, nothing deployed.
- Same day, on the line icons — owner: **"no, we need higher quality icons, you can take the 3D or something better."**
  The three cards now carry Miguel's 3D clay icons from the VSL library (set 2; orange, black, cream), copied to
  pages/_assets/images/icons-3d/ as webp, 128 px high on the card (104 px on a phone): the armchair with the speech
  bubble (Tell us about your business), the puzzle (Fill in your page, with us), the stairs with the flag (Say yes, and
  go live). Our pick from the fifteen, hers to change: `picture` in system/copy.md, section Part. The library has no
  page, pen or tick; a closer fit for card 2 would be a new drawing in the same style. The VSL folder was only read.
- Same day — owner: **"you have not built the bouncing cards… And when you touch on them, I want the elements to be
  interactive, somehow. Once you have this, I would like to say yes, and then deploy."**
  - **The game is on the real pages** (locally): /client-loop/ and /system/ show the moving cards in place of the tick
    cards; /es/sistema/ keeps the tick cards. Its files left the lab folder (pages/_assets/tried-game.js and .css), its
    words are in system/copy.md (section Game). On the real pages it wears their look (hard orange shadows, the
    handwritten "clear the table").
  - **The four Atomic Funnels figures are off the page** (freebie, webinar, ads, high ticket): never checked against
    their original source. They wait as a comment in system/copy.md, section Game.
  - **The cards answer the touch:** a pressed card lifts and its neighbours step aside; a touch on the bare table
    scatters the cards near it; a card let go over the table lands there and keeps the speed of the hand, so it can be
    thrown and knocks the next one on; all slow back to the calm drift. Dropped outside the table it goes back, as
    before. Only with motion allowed. A thrown card loses keyboard focus, or it would lie still.
  - **Tested in a headless browser, mouse at 1440 and touch at 390:** drift, press, throw, tap and choose, drag into a
    box, no script errors, no sideways scroll. Not yet tried by hand on a real phone.
  - **Before a deploy:** her yes on the page; the four disagreements in "Your part" (calls, copy, tickets, four weeks);
    Impeccable and Kowalski; a commit of the System work without the pocket draft; the release through sansara-deploy
    (one production release a month, on the 15th; the last was 2026-11-07).
- Same day, on the guarantee — owner: "when we say that we guarantee a stranger can buy from you, does it mean that they
  will buy or they can? … I don't want to give any guarantees that I will get sales"; then, on our clearer versions:
  **"No, I prefer to leave it in a gray area, like can"**, and **"soften up your carrying of the risk, I think I will
  just remove that part."** The guarantee stays word for word ("We don't guarantee sales; nobody honest can. We guarantee
  a stranger can buy from you."), with its two boxes. The heading **"You carry none of the risk" is off** the English
  pages (kept as a comment in system/copy.md). Not changed, flagged to her as leaning towards "will": outcome 4 "They'll
  book or pay, even when you're busy." and the box title "If it doesn't work, we keep working."
- **The name is "Loop Starter"** (owner: "if we call it the Loop Starter, then it needs to be the Loop Starter"; "in the
  VSL I say starter loop"). Checked in the VSL's script and subtitles (read only): it says "We call it the Loop Starter.
  Live in four weeks, from 2,500 euros", 22 times "Loop Starter", never "Starter Loop". The page says "Loop Starter" too.
  Still on the page under other names, to settle with her: "The Loop", "the system", "your loop".
- Same day, on the end of the offer section, once the heading was gone — owner: **"This last part is not properly
  designed… try to do without the AI slop. Impeccable style… some kind of FAQ, identify which section this will
  belong… this part seems unfinished."** Each piece went where it belongs, word for word:
  - **Small print under "What's included":** "Built where you already are", "100% yours", "Not included" and "After the
    Starter" are one quiet block of four notes, two by two on a hairline, set left like the lists. "Not included" and
    "After the Starter" used to stand apart, one above the button and one under it.
  - **"Do I need ads for this to work?" is in the FAQ** (after the audience question): it is a question.
  - **The offer closes on one sand panel:** the two promises on the left, one over the other ("If it doesn't work, we
    keep working." and "The price doesn't move."), the button and its small line on the right. Before: two boxes of
    unequal height with nothing over them, a row of notes, a centred button, a last line. One column on a phone.
  - English System pages (and the lab versions, same body); the Spanish page has its own price box. Rules at the end of
    system.css (.sy-fine, .sy-end). Seen at 1440 and 390.
- Same day, the value bars — owner: **"in the other chat, we made a small screenshot with the value equation with some
  bars. It could be nice if we add it somewhere as a small section here."** Built as a small section, `## Match` in
  system/copy.md (local only, not live):
  - **Source:** the "four things match" card of the VSL, step three (videos/vsl-client-loop/edit/06-the-five-steps, read
    only). Words are Miguel's as spoken: the title "We shape the offer, and make sure *four things match.*" joins his
    first and last clause; the four lines are his ("The result they want", "How sure they are it will work", "How soon
    they will get it", "How little effort it takes"). His middle sentence ("We make it extremely specific, how your
    skills are going to solve this problem and for whom") is left out: "this problem" points at the video's step two.
  - **Look:** the page's own, not the video's dark app window: heading left, four lines with an orange bar each right,
    one column on a phone. No label above the heading, no figures. The bars start uneven and grow to the same length
    when the section comes into view ("match"); all full without motion.
  - **Place (our pick, hers to change):** between the game and "Your part", so it reads "our part, then your part" and
    the backgrounds alternate (dark, cream, sand). The other candidate: just above the offer.
  - English System pages (/system/, /client-loop/, lab versions); the Spanish page is untouched. Rules at the end of
    system.css (.sy-match). Seen at 1440 and 390, the bar motion measured; Impeccable on /client-loop/: 14 findings,
    the same 14 as before the section (none from it). Kowalski not run yet.
  - Open with her: the title ("the offer" as he says it, or "your offer" as the page speaks), whether the middle
    sentence comes in (it needs a small rewording), the place.
- Same day, on seeing the new section's heading — owner: **"remember to include the tips of Impeccable to correct this
  double font… AI slop."** A heading is now set in one family on the English System pages (local only, not live):
  - **What changed:** the stress words of the h1 and every h2 are in the heading's own face and weight (Hanken Grotesk
    800), no longer the italic serif. They keep the orange and the pen line under them. One rule at the end of
    system.css, on pages whose body has `.sy-one`: /system/, /client-loop/ and their two lab versions.
  - **Impeccable's tips behind it:** typeset: "use the fewest roles and families that make the hierarchy unmistakable",
    no "second family without a clear role it alone can perform"; the detector's "italic serif display" finding.
    Detector on /client-loop/: 14 findings before, 7 after (the seven italic-serif headings are gone; left: WhatsApp's
    grey in the phones, three line lengths, the cards in the phones, cream, the moving band).
  - **This replaces** her word of 10 Dec for the lab ("you keep the stress words on the different font, no?"), and the
    brief's "italic serif word in headlines" on these pages. The hero and the closing band changed too; to take them
    out, or all of it, the rule is one line.
  - **Not touched:** the Spanish page, "in your pocket" (same .sy-en class, so the rule got its own class), the home,
    the serif in running text (the hero's subtitle, the game's closing sentence). Seen at 1440 and 390.
- Same day, the second promise at the end of the offer — owner: **"the piece for the call? remove that. Like price
  does not change."** "The price doesn't move." / "You hear it from the free call, before anything starts. It doesn't
  change after." is off the English System pages (kept in a comment in system/copy.md, Price, risks). The closing panel
  now holds one promise ("If it doesn't work, we keep working.") beside the button. Still on the page, not touched, to
  ask her: the small line on the price card, "You'll know the price from the call. Bigger projects get a fixed written
  quote within 24 hours."
- Same day, the value bars again — owner: **"the bars we used in the VSL are more complete, with raise, maintain etc."**
  Each line now carries the word and the arrow of the VSL's fuller card (props-v2-with-value-tool.json): The result
  they want, up, Raise; How sure they are it will work, up, Raise; How soon they will get it, down, Sooner; How little
  effort it takes, down, Less. There is no "Maintain" in the video's card, so none on the page. Arrows are drawn (a
  mask in the accent colour), not font characters. Seen at 1440, 390 and 340.
- Same day, her answers to the batch — owner: **"yes the price is fixed, so line goes. No need maintain, but not all
  bars need to get until the end. Regarding the font follow Impeccable guideline. Your offer."**
  - **Price card:** the small line under its button is off ("You'll know the price from the call. Bigger projects get a
    fixed written quote within 24 hours."; kept in a comment in system/copy.md). Still on the card and to ask her,
    since the price is fixed: "From" before €2,500.
  - **Bars:** no "Maintain". The two we raise grow long (to the end, and nearly), the two we cut shrink short, each the
    way its arrow points; lengths are a picture, not figures.
  - **Font:** Impeccable's guideline stands for every heading of the English System pages, the hero and the closing
    band included (one family). The serif stays in running text (the hero's subtitle, the game's closing sentence): one
    role, and the detector raises nothing on type (7 findings, none typographic).
  - **Bars heading:** "We shape your offer, and make sure *four things match.*" (was "the offer", as Miguel says it).
- Same day, where the VSL lives — owner, after the options (Netlify, YouTube, Vimeo, Bunny) and Bunny's pricing page:
  **"I will use Bunny then."** The 7 min 36 s VSL goes on Bunny Stream, not in the repo and not on Netlify (a video
  that size would eat the 300 monthly Netlify credits all sites share; at zero every site pauses). Netlify keeps
  hosting the site. Pricing page read that day: "$1 Monthly Minimum", storage "From $0.01/GB", delivery "From
  $0.005/GB", encoding free, 14-day trial without a card.
  - **Plan:** she opens the account (her email, her payment); the web version (normal colour, not HDR) is uploaded
    there; the landing plays it in the film slot under the hero (_partials/system-film.html, off since 26 Oct), with
    film.js's 15-second watch event kept. netlify.toml's Content-Security-Policy needs the library's own host added.
    No Bunny API key in this repo (public).
  - **Waiting for:** the final VSL (the other chat was still on v2 of the final at 20:53), the Bunny account, her
    words for above the video (the Film section's words describe the old 90-second film), and whether /system/ gets
    it too or only /client-loop/.
- Same day, later — owner (after her partner's point that YouTube shows no ads, can be embedded and is free):
  **"YouTube is free."** **YouTube replaces Bunny** for the VSL: unlisted on YouTube, no Bunny account. Prepared, off
  until the video is up (local only, not live):
  - **Player:** under the hero of /client-loop/ only (vsl.* in client-loop/copy.md; /system/ and the Spanish page don't
    get it). Our own poster and one round play button; nothing loads from YouTube before the visitor presses play (no
    Google request or cookie before that click, tested: 0 requests before, the player from youtube-nocookie.com after).
    assets/vsl.js sends one standard ViewContent at 15 s of real watching, as film.js did; a plain embed plays
    untracked if YouTube's script is blocked. Styles at the end of system.css (.sy-vsl).
  - **netlify.toml:** the Content-Security-Policy now allows www.youtube.com (the player's script) and
    www.youtube-nocookie.com / www.youtube.com (frames). Not testable locally (the dev server sends no such header):
    check on the live page after the release.
  - **To switch on:** the `## Vsl` lines described at the end of client-loop/copy.md (YouTube id, poster frame, label;
    heading and small line optional).
  - **Open with her:** the privacy page (soon/privacy.html) does not mention YouTube yet; a page that plays a YouTube
    video should, in her or her adviser's words (not written by us).
- Same day, later — split with the VSL chat (agreed between the two chats, for the owner to see): that chat owns the
  video files, the YouTube uploads and test, the play-button options for Miguel and the poster; this chat makes every
  change in this repo and that chat does not edit it. That chat proposes three buttons on the poster (A pulse ring,
  B pill with his first line, C muted 8-second teaser with "Click to listen"); the landing gets the one she or Miguel
  picks, nothing built until then. Poster for the page: that chat's frame at 7.3 s of the hook (1600x900). The id goes
  in only once the kept upload is Unlisted (a private video can't play on the page; the private test is not used).
- Same night, 23:00 — Miguel ("offload the info to the other agent"): this chat now also owns the YouTube test and the
  play button; the VSL chat stops touching both. State: two private tests on the Sansara Media channel (SDR and HDR,
  title, audience and description set; no thumbnail, comments or embedding check yet) and one unsaved duplicate draft.
  Next, all with Miguel: he compares the two tests on his phone and the Surface (the VSL chat recommends SDR, the look
  approved in every review round); the kept one goes Unlisted with the 1280x720 thumbnail, comments off, embedding on;
  the other test and the duplicate are deleted only with his OK; he picks button A, B or C (the VSL chat recommends C).
  Whether it ships on 15 December is decided with him under the release rules. Upload sheet and files stay in
  marketing/videos/vsl-client-loop/edit/play-button/ (read from there, not edited from here).
- Same night — Miguel (relayed by the VSL chat): "I want it to continue putting in the video and finalizing the landing
  page". The VSL is on in /client-loop/ (local, not committed, not live): `## Vsl` in client-loop/copy.md with the SDR
  test upload (it plays once Unlisted; the HDR one is only an id swap), poster = his smile at 7.3 s, 1600 x 900
  (pages/_assets/video/client-loop-vsl.jpg), screen-reader label "Play the video", no heading or line above it until
  she or he gives the words. Button: the plain round one until A, B or C is picked. Checked: no YouTube request before
  the click, the player loads the SDR upload after it; Impeccable shows the same 7 known flags, none from the video;
  Kowalski's animation standards → hover scale only with a real mouse, a 0.97 press response, neither with motion off.
- Same night — Miguel: "put the video in unlisted": the SDR test upload is Unlisted on the Sansara Media channel (done in
  Studio, checked: YouTube's embed lookup answers for it), so the landing's player plays it. HDR test and duplicate draft
  untouched.
- Same night — owner: "should the VSL go as hero like Atomic Funnels? or the very first thing with a title". Built in the
  lab only, two placings of the same video hero (her words unchanged, the live landing unchanged):
  **A** /lab/client-loop-vsl-a/: the video takes the founders' photo's place (video left, her words right; on a phone
  the video on top). **B** /lab/client-loop-vsl-b/: Atomic's order, centred: the handwritten hello and the headline,
  the video, the button, then the subtitle; the small "For coaches, therapists…" line is left out in B (hers to keep or
  drop); sized so the button is still on a laptop's first screen. How: system-body.html shows the video hero where the
  copy has vsltop.youtube (only pages/_lab/vsl-top/copy.md, read by the two lab pages); styles in
  assets/lab/client-loop-vsl.css. Checked: /client-loop/, /system/, /es/sistema/ and the Impeccable lab build byte for
  byte the same as before; play works on B; Impeccable on A and B shows the same 7 known flags. Once she picks, the
  live landing gets `## Vsltop` instead of `## Vsl` and the chosen rules move into system.css.

## 2026-12-14: Miguel's hero words for the landing, lab C (local only, not live)

- Miguel (relayed by the VSL chat, settled in the morning, two changes later the same day) on layout B: title "The sales
  funnel your coaching business needs, live in 4 weeks." ("actually" out: "doesn't bring much"; the 4 weeks in the big
  title "like Atomic Funnels", because in the subtitle "you barely see it"); subtitle "**Without losing control.** Your
  offer, made so clear that even someone who's never heard of you can't find a reason not to buy or book your service."
  ("Built with you" out of the hero: "maybe it's clearer at the bottom, in the other section, when we explain what they
  need to do"); on the video "1 · Start here / Watch the video (7 min)" (his idea, after Atomic's "Step 1: Click to
  watch this video"); button under it "Book your free call" ("is nice"; he also liked "Continue to book your call").
- Built in the lab only: **C** /lab/client-loop-vsl-c/ = B with those words, the label in a dark pill on the poster
  (bottom left on a phone, clear of his face; left and centred on a laptop) and the step number 2 in the button's orange
  circle. The stressed "in 4 weeks." never wraps, so the pen's underline reads. Words in pages/_lab/vsl-top-c/copy.md
  (vsltop.title, subtitle, start, start_note, cta, cta_number win over hero.* only where set); the live hero words
  (Chrissy's, 5 Nov) are untouched, and /system/ would keep them even once the landing takes his (the landing's own
  copy.md can carry vsltop.*). Checked: /client-loop/, /system/, /es/sistema/, lab A and B byte for byte the same;
  play works on C (no YouTube request before the click); title, video, button and the bold line fit a 1440 x 900 first
  screen; Impeccable shows the same 7 known flags; verify ok.
- Open before it can go on the landing: Chrissy sees the title that replaces hers; "in 4 weeks" (hero) vs "in under four
  weeks" (offer, Loop Starter, the case); "Book your free call" on a button that opens the form first (her 10 Dec
  decision) or the calendar straight away; "Built with you" now has to be carried by "Your part"; layout B said outright;
  play button A, B or C (C now has the label instead). Miguel asked for it on develop "and the release version, maybe"
  and for a last review with "Ultra Code agents": both wait for a go given in this chat.
- Captions under the three testimonial phones and the "So you're building me a website?" placement: the VSL chat's
  proposals, not picked by Miguel yet, not built ("tens of thousands" only if the coach said it).
- 08:20 — Miguel (relayed by the VSL chat): "Put the HDR. In 4 weeks. It's nice. Book your free call. I think you have
  the website thing. It's connected to Calendly." The kept upload is the HDR one: the VSL chat set wjbboXqWhq8 to Unlisted
  at 08:25 (checked from outside); the landing's and lab C's id change from vMArDFz46p8 to it once the VSL chat's
  read-only review of lab C is in (no page changes while it runs). The SDR test stays Unlisted and the duplicate draft
  untouched until he says to delete them. "In 4 weeks" stays in the hero; "in under four weeks" further down not
  answered. "It's connected to Calendly" reads as: the button opens the calendar; Chrissy's 10 Dec form-first decision
  is the other side, so the button keeps the form first until she or he says otherwise in so many words. He has not seen
  the play-button options A, B, C (the VSL chat points him to them). Still open: Chrissy seeing the title; layout B
  said outright.
- Same morning, fixes from the VSL chat's read-only review of lab C (report: marketing/videos/vsl-client-loop/edit/
  play-button/hero-review 2026-12-14/REVIEW.md), each measured before and after in a headless Edge:
  - Phones (/system/, /client-loop/, labs): the hidden "This works for:" in each phone tag stretched a phone's page to
    706 px once the phones had appeared (every pop-up opened after that was cut). `.sy-quote .sy-wa-for { position:
    relative; }` in system.css: 390 wide after scrolling the whole page, at 320, 360 and 390.
  - Alice's phone: her video made the content 506 px in a 480 px screen, so the message bar was cut. Her video bubble
    76% → 68% of the chat: 480 in 480 at 1440 and 390.
  - The lead form put the cursor in the bots' trap (bot-field, first input in the form) since 27 Sep, live: typed
    letters went there. lead.js focuses the first input that isn't hidden or tabindex -1: the name field (checked on lab C
    and /client-loop/). The same line is on develop (lead.js line 120) and needs the same fix at the merge.
  - Lab C hero: the video is also capped by the window height on a laptop (min(760px, max(420px, (100svh − 424px) ×
    16/9))): the button is on the first screen at 1440×900, 1440×790, 1366×768, 1366×650 and 1024×768 (it was below
    the fold at 1366×768). The label's size follows the video's width (container query at 620 px), so a small video
    gets the small label at the bottom left, clear of his face. The hero's subtitle and button come in on load in their
    stagger (they waited for the first scroll near the fold). The hello stays on one line down to 320 px.
  - Video: the HDR upload wjbboXqWhq8 in /client-loop/ and the three lab pages (Miguel: "Put the HDR"); plays, no
    YouTube request before the click.
  Checked: verify ok; Impeccable on lab C the same 7 known flags; /system/ and /es/sistema/ HTML unchanged.
- Same morning, Miguel (relayed, about 09:40): "We release tomorrow. We will correct everything… at least we'll have to
  have 2 calls… 5 support tickets during maybe 1 month, 2 months. I don't need to specify now… book your free call. It
  could be a form where they give the data… and in below I give them the direct access if they want to book directly."
  Applied in system/copy.md (shared by /system/ and /client-loop/): "Your part" step 1 "**Two strategy calls** with
  both of us" (was "**One kickoff call** with both of us, 90 minutes"); step 3 "No juniors" (was "No juniors, no
  tickets"); five support tickets with no period in How step 4, the outcome "It's yours.", the price card point and
  What's included (and the unused `included` list); "four weeks" in the case, the offer intro and the FAQ ("Four weeks.
  We'll give you…", was "About four weeks"). Not applied, waiting for an owner: Chrissy's /system/ hero line "Done
  with you, live in under 4 weeks" (the VSL chat's proposal: "live in 4 weeks"); "About seven hours of your time"
  (counted with one 90-minute call?); "One copy session together" against "you write, and we review it twice" (A/B);
  the form's words after "Book your free call" (they come with develop's form at the merge). The flow stays form first
  with the direct booking under it. Telling the two doors apart in the data: after the merge, on develop's form.
- Same morning, later — Miguel (relayed): "Yeah, it's okay. Direct booking call." The hero's "Book your free call" opens
  the booking calendar straight away; every "Talk to us" button keeps the form first (Chrissy's 10 Dec rule, changed
  for this one button by him). How: `cta_direct: yes` in the hero copy puts data-book-direct on that button
  (system-body.html, data-source "hero: book directly"); lead.js opens the calendar for a [data-book-direct] button on a
  form-first page. The two doors in the data: a booking now also sends the data-source of what opened the calendar, as
  content_category on the Pixel's Lead and Schedule (content_name stays "calendly booking", as the ads read it) and as
  a second Hotjar event "Calendly: booked via <door>". Tested in lab C: hero → calendar, header "Talk to us" → form, a
  simulated booking → content_category "hero: book directly". Not built yet, waiting for his pick: a small line under
  the button (his idea: "you can always reach us by email"; the VSL chat's: "Have a question first? Write to us." as a
  link to our form). Calendly's own cookie notice still covers part of the pop-up on a phone; hiding it is a consent
  question for the owners (backlog), not changed.
- Same morning — Miguel ("Okay, I agree", to the VSL chat's proposal; his first idea was an email link): under the
  hero's "Book your free call" (calendar), a small text link "Have a question first? Write to us." that opens our form
  (data-source "hero: question first", so its leads are told apart too). Lab C only (vsltop.cta_ask); tested: the link
  opens the form with the cursor in the name field, the button opens the calendar.
- Same morning — Miguel (relayed): "we don't need to be so specific… can't [say] exactly the hours… for the copy… I will
  interview them, I will guide them with some questions, I will provide them some structure. They need to provide me a
  first draft, and we will iterate over it… some of the things we'll have to leave for the call". Applied (the VSL
  chat's wording of it, which he saw): "Your part" step 2 "**You write a first draft,** and we improve it together" (was
  "**One copy session together,** where we sharpen the headline, the promise and the call to action"); "you write a
  first draft, and we improve it together" in the website phone's reply, How step 3 and the included list (was "you
  write, and we review it twice"); the line "About seven hours of your time, across four weeks." is gone (the template
  now shows that line only where it is set). The three `when` notes stay PENDING, which the page does not show. Left for
  the owners: the FAQ "If you don't have an audience yet, the system starts with getting you seen" against "More
  visitors. It works with the people who already find you" (her words, A/B).
- Same morning, correction — Miguel (relayed): "No, we write the copy. We provide you a copy structure to fill the
  details, and we will complete it from the details of your business." The "first draft" wording of the entry above is
  undone in all four places (back to "One copy session together…" in Your part and "you write, and we review it twice"
  in the website phone, How step 3 and the included list) until his words for it are settled (the VSL chat's proposal:
  "you fill in the details, and we write the copy from them"). The hours line stays out; the `when` notes stay
  PENDING (Week 1 / Weeks 2–3 / Week 4, or none: his answer to come). Also to come, in his words: the funnel does not
  bring the audience ("Traffic goes apart… She can bring the audience with ads, or she can use her organic audience…
  'It works with people who already find you'… that's not true"): the website box's "More visitors. It works with the
  people who already find you." and the FAQ answers on audience and ads.
- Same morning — Miguel (relayed, his words tidied by the VSL chat, which he did not object to), applied in
  system/copy.md (/system/ and /client-loop/):
  - Copy work: "Your part" step 2 "**We write the copy** from what you fill in" (was "**One copy session together,**
    where we sharpen the headline, the promise and the call to action"); "you fill in the details, and we write the copy
    from them" in the website phone's reply and How step 3, and "You fill in the details, and we write the copy from
    them." in the included list (all were "you write, and we review it twice"). "Two rounds of changes included" stays.
  - Website box, "What it isn't": "More visitors. It works with the people who already find you." out ("I will remove
    this"; "this is just the funnel. Traffic goes apart"). The other two items stay (to confirm he meant the item, not
    the box).
  - FAQ: the audience answer is now "Yes. The funnel works with your main source of traffic: SEO, Instagram, email lists,
    referrals or ads. Bringing the people is a separate step, once the infrastructure is in place." The question "Do I
    need ads for this to work?" and its answer are gone ("I remove… do I need ads for this to work?"). A comment in
    system-body.html still mentions that question's move to the FAQ; left as it is, so the parked Spanish page is not
    touched.
  Checked on both pages: the new words show, the old ones are gone; verify ok. Still to come: the `when` notes.
- Same morning, last copy points — Miguel (relayed): the "What it isn't" box stays (only the "More visitors" item went).
  Week notes on "Your part" ("Yeah, it's fine"), after the VSL's five steps: "Week 1: we listen", "Weeks 2–3: gap,
  offer, funnel", "Week 4: build and check" (were PENDING, not shown). Checked at 1440 and 390: the handwritten notes
  fit beside the 3D icons. verify ok. All copy points from the review are now settled or applied, except the owners'
  permissions (title, Alice, quote 2, privacy page).
- 12:40 — Miguel, in this chat: "Primero de todo, despliega la página web con el vídeo VSL… Desplégalo" (and, relayed
  from the VSL chat, on what he takes on by going live today: "Yeah, I accept all these things that you're telling me":
  Chrissy has not seen the new landing title; Alice's OK for face and name and the two other clients' permissions are
  not on file; /privacy/ is "Coming soon"; this release takes the December slot, a day before the 15th). So:
  - The December work is committed on feature/hero-button-band, without the "in your pocket" page and its lab pages
    (unapproved; they stay on disk, untracked). `.netlify/` is ignored.
  - develop merged into the branch: the form is the owner's of 10 Nov (kicker "Same-day reply", her intro, the channel
    choice, "Website or Instagram", "Send, we'll reply today"). One link under it: on the System pages "Or book your call
    here directly", which opens the booking pop-up in place (and still sends the Pixel's BookingClick). The System's own
    draft intro for the form is dropped for hers. The "Prefer WhatsApp?" line under the form stays off, as since 10 Nov.
  - The landing is lab C: `## Vsltop` in client-loop/copy.md (his words, the HDR upload), vt-b vt-c on <body>, the
    hero's rules moved from the lab file into system.css (the lab file keeps placing A). /system/ keeps Chrissy's hero.
    The subtitle is his settled one ("Without losing control. Your offer, made so clear…"); the afternoon's idea of a
    line for people who already sell (after a lead's feedback) is not settled and not in.
  Checked on /client-loop/: the hero at 1440×900, 1366×768, 390×844 and 320×640 (button on the first screen, no
  sideways scroll after the whole page); hero button → calendar, header button and "Have a question first?" → form with
  the cursor in the name field; the form up to its POST (intercepted): source, utm_*, fbclid, channel, website, the
  WhatsApp number with its country code, bot-field empty; play loads the HDR upload, nothing from YouTube before the
  click; Impeccable the same 7 known flags; verify ok.
- 13:30, right after the release went out — Miguel: "remember the pixel… on the video. Because we want to trace the amount
  of people that watch the video. When people reproduce it." The video already sent one ViewContent at 15 s of real
  watching; added to vsl.js, as custom events for counting and audiences only (ads stay on Lead or a booking): VslPlay
  once when the film really starts, VslProgress {percent} once each at 25, 50, 75 and 95 % of the film watched (jumps
  ahead don't count); the same steps as Contentsquare page events on the landing. Checked: VslPlay and the 15 s event in
  a real player; the percent steps against a simulated player (YouTube stops any video after about 45 s in the headless
  test browser, an unrelated public video too, so real playback can't reach 25 % there). It goes out as a second upload
  of the same release. And: "Do not deploy the consulting": the monthly consultancy page is not in the release
  (/consulting/monthly/ answers 404 live; its files are not committed).
- 2026-12-14, evening, Miguel, the landing's subtitle (local only, not live). A lead who already sells (validated high
  ticket, a mid ticket that works) read the top as "too oriented to the offer" and thought we don't do what he needs:
  "the way it's phrased, the copy speaks to people that nothing is really working at all, so we push away the people
  that already have something". His words, in steps: "we create a system around your offer", then "we engineer a
  system", then "connected to your traffic source and tools … this is more specific now because we're talking about
  tools, we're talking about system, we're talking about acquisition somehow". And: "I will remove the thing of
  without losing control." New `vsltop.subtitle` in client-loop/copy.md: "We engineer a system around your offer,
  connected to your traffic source and tools, made so clear that even someone who's never heard of you can't find a
  reason not to buy or book your service." Plain text, no bold opener. "Tools" is backed by the page ("On the tools you
  already use"); "connected to your traffic source" by the audience answer in the FAQ (bringing the people stays a
  separate step). Measured: on a phone (390) the subtitle is on the first screen under the button; on laptops it starts
  just below the first screen, where the old one started. /system/ keeps Chrissy's hero. Open: whether the subtitle
  should move above the video on laptops (lab first), and his other candidate line, "Your accountable partner for your
  coaching business, whether you're starting from scratch or scaling what already works."
- 2026-12-14, evening, Miguel, the balance between loss aversion and the reader who already sells (local only, not
  live). His words: "in this landing page copy, we try to tackle more on the aversion loss than on the positive
  things. Now the offer looks a bit like people have something that is really not working … someone that just wants
  to improve what they have, maybe they don't feel compelled by your offer … find a good balance between risk aversion
  and actually not pushing away people that are willing to scale." His test reader: someone with a high ticket who
  sells from Instagram, without a good infrastructure, "the target person". Counted on the landing: ten lines about
  losing clients, "scale" not once. The rule applied: loss language stays where it is about the risk of buying (fixed
  price, guarantee, stranger test, the burned-by-an-agency answer) and is softened where it gives a verdict on her
  business. Six lines proposed as A/B; his answer: "refine a bit yes, the sections". Changed in system/copy.md, which
  feeds /client-loop/ and /system/ (the Spanish page is untouched): (1) after the card game, "It doesn't matter. They
  all share the same gap: nobody decided…" is "What worked and what didn't usually comes down to the same thing:
  whether one offer leads and one path is built around it."; (2) the Starter's intro ends "…whether we build it from
  scratch or scale what already works." (was "in your name"; his own line from the subtitle round, with "we build it"
  so it does not clash with "not for you if nobody has paid you yet"); (3) outcome 1 is "You'll know what already
  works, and where clients drop off." (was "You'll know where you lose clients."); (4) one new line in "This is for
  you if…": "You already sell, mostly from Instagram or referrals, and you want it to happen every month, not only in
  the good ones" (after a lead's "every month, and not now and then by luck"); (5) the call's headline is "Know what
  stands between you and more clients, in one call." (was "Know what's really costing you clients…"); (6) the close
  says "where your loop is still open" (was "is broken"). Left as they are: "…and still don't make a single sale from
  them" in the followers answer (needs his facts), the small note under the call button ("where you're losing
  clients"), and the subtitle. Subtitle candidates of the same evening, undecided: "The infrastructure you need to
  ramp up your coaching offer, streamline sales and increase conversion", "sales funnels, engineered to convert", "we
  build the infrastructure to convert more clients: a clearer path and less friction to the purchase". Checked by
  eye at 1366 and 390: no line breaks badly; the two design checks were not run (words only).
- 2026-12-14, evening, Miguel, the card game's tone (local only, not live). His words: "this game gives a bit
  desperate vibes"; then "maybe it's what have you tried until now, and change a bit the wording, evaluate the wording
  to be less desperate". Read closely: a card's hard reply only appears when she sorts it into "Didn't work at all"
  (the other boxes answer kindly), so the tone comes from the question and from card titles written as struggles.
  Changed in system/copy.md (both pages): the question is "What have you tried *until now?*" (his words; was "What
  have you *already tried?*"), and five card titles: "Ran ads" (was "Ran ads, on and off"), "Sold through your DMs"
  (was "Answered every DM yourself"), "Offered one-on-one high ticket" (was "Tried one-on-one high ticket"), "Worked
  with a business coach" (was "Paid a business coach"), "Hired different people" (was "…over the years"). Untouched:
  the replies, the four boxes, and "Spent plenty of money on an agency or ads", which is the owner's own wording. The
  titles travel in the Pixel's TriedCardSorted event (content_name) and in the message of the form, so both show the
  new titles from now on. Open, his idea of the same evening: a result at the end that reads the boxes and points to
  the offer ("if nothing worked and they are frustrated it's ok, this offer is for you; if all worked and want to
  focus on scale, this is for them"); words proposed, not built.
- 2026-12-14, evening, Miguel, the game's result reads the boxes ("ok to build and deploy"). His idea: "we can build
  some logic on the baskets in a way that the result reinforces our offer, for example, if nothing worked and they
  are frustrated it's ok this offer is for you, if all worked and want to focus on scale this is for them". Built in
  the game itself (tried-game.js, tried-game-play.html, tried-game.css; words in system/copy.md, `game.result_*`):
  when the table is clear, one serif line under "Share it with us." says what her table means. The fullest group
  decides: "works" is "Worked a little bit" plus "Worked excellently", then "Didn't work at all", then "I never
  tried"; a tie is "mixed". The four lines are ours, shown to him first; one word differs from what he saw ("A clean
  start", not "A clean table", because every table is cleared at that point and the line under the game already says
  "a clean start"). The line sits above the four lists, so a long list never pushes it out of sight. Its first
  sentence opens the message that goes with the form ("Most of it works."), and the Pixel's TriedTableCleared event
  carries `result` (works, none, never, mixed), for audiences only. Tested at 1366 and 390 with six sortings (each
  outcome, all in one box twice): the right line each time, no JS errors, no sideways scroll. On a phone the pop-up
  scrolls to its button, as it did before with fifteen cards.
- 2026-12-14, evening, second upload: live on Miguel's "ok to build and deploy" (Netlify deploy
  `6b2030c824adcfd71c9520bc`, `main` = `7537f86`, tag `release-2026-12-14b`; see RELEASES.md). In it: the subtitle,
  the six lines, the game's new words and result line, the film's play and progress events.
- 2026-12-14, evening, Miguel, the film on the landing (local only, not live): "You can take image from the
  unpublished VSL, which is seen better. You can see better without the light glare. What happened?" What happened:
  the page plays the HDR upload (his "Put the HDR" of the morning). Compared on YouTube's own stills of both uploads
  at the same moments: on a screen without HDR the HDR upload comes out darker, white titles and cards turn grey and
  the lamp above his head stands out; the SDR upload (vMArDFz46p8, still Unlisted, plays in the embed, 456 s) shows
  white as white. `vsltop.youtube` in client-loop/copy.md is back to the SDR id; the lab pages keep the HDR id. Waits
  for his go for the upload. The poster is unchanged (it was taken from the same take and looks the same).
- 2026-12-14, late evening, Miguel, a round of landing changes (local only, not live; he: "Start by this and I will
  continue now"). (1) Order: "the part of 'So you are building a website' goes together with 'But I could do all of
  this myself', 'But I already have plenty of followers'": on /client-loop/ the website answer now opens the Honest
  answers, after the price (`## Order` / `website:` in client-loop/copy.md; the section is its own partial,
  _partials/system-website.html). /system/ keeps it under the client messages, where the owner put it. (2) One line
  under each client message's tag (`who` in Quote, Quote 2, Quote 3), his facts, our wording in American English:
  the therapist is the owner of a brick-and-mortar coaching and massage therapy business scaling online so clients
  book on their own instead of being chased on WhatsApp; Alice a content creator starting her own network marketing
  business, shaping her offer and her audience from scratch; the business coach getting his first high-ticket sales,
  with people showing up to his sales calls for the very first time. (3) "Four things match": "when people scroll
  down, the bars move, so it's a bit dynamic": sy-match.js sets --p from the list's place on the screen, system.css
  turns it into each bar's length, rows a little after each other, both ways; reduced motion keeps the end lengths,
  no script keeps the old once-only move. (4) "Your part": "we don't have any part where we talk about the funnel
  itself… at which step do we build the funnel": week 1 ends with a first draft of the funnel (his "preliminary
  design", in coaches' words), choosing how the offer reads on the page and which funnel fits it (free community,
  webinar, freebie or quiz, his list); step 2 is "Approve the plan, then we build" (his "critical decisions before
  build": offer, funnel, the path from first click to booking; then funnel, pages and every step in between); step 3
  "Test it, say yes, go live" (yes or change this, the path walked the way different strangers would, a walkthrough
  with him, the handover). Week numbers kept (four weeks; he said "week 3" for the release). His "3 tickets" not
  used: the page says five (his decision of the morning). (5) The promise "If it doesn't work, we keep working." ("not
  correctly phrased… What if after release there is mistakes or problems? Will I be left alone?… a card like honest
  answers") is an Honest answer card at the end of the price: "What if something goes wrong after launch? Am I on my
  own?", the same facts; the sand panel drops its background around it (Impeccable: no card in a card). Checked:
  verify ok, laptop and phone screenshots, the bars at five scroll points both widths, Impeccable on /client-loop/
  (no new findings after the panel fix). Kowalski not run.
- 2026-12-14, late evening, Miguel, the four bars and the steps (local only, not live). (1) Chrissy, relayed by him:
  "when we put these bars, we don't know how soon do they want it… specify that it is how soon your client wants it…
  are we talking to the reader of this landing page or to the client of the one that is reading?": a hand note "for
  your clients" above the bars, the first line is "The result your clients want", and "How soon they get it", "How
  little effort it takes them". (2) His: "the funnel needs to be depending on the offer, on the value equation… the
  offer needs to be mapped and connected with the landing page", then "something like that below or next to the value
  bar": one line under the bars, "Then each one gets its place on your page: the result in your headline, your proof,
  your timeline, and what you do for them." (our wording). (3) His: "highlight, maybe bold the square… What do they get
  after each week? Not just a phrase at the bottom": each step ends on a "You get" strip across the card's foot (not a
  card in the card): week 1 a first draft of the funnel; weeks 2–3 the funnel built (pages with the copy, booking or
  checkout, every step in between); week 4 tested and live, logins, a written guide and the support tickets (no
  number while three or five is open). Step 1's "You end the week with a first draft" moved into its strip. The scroll
  rule for the bars keeps winning over the once-only move (`:not(.is-scrub)`). Checked: verify ok, bars at five
  scroll points at 1366 and 390, screenshots, Impeccable (no new findings). Open: his Step 1 wording (A now, B "We map
  your offer onto your page, lever by lever…"), urgency only with a real number, tickets three or five.
- 2026-12-14, late evening, Miguel, the four bars once more (local only). The heading is "We shape your offer, and
  *optimize four things.*" (his: "They don't need to match, no? I think they need to be optimized"; the VSL keeps its
  own words). The line under the bars ("this is not 'you get'. Why this is important, and make it a line") is now
  "Get these four right, and your clients run out of reasons to say no.", across the section under heading and bars,
  one line on a laptop, two on a phone. The bars follow the scroll on this version; the live site still has the
  once-only move until the next upload. The content plan got a carousel idea for the same thought (C7 in
  12-13-vsl-cutdowns/work/CONTENT-PLAN.md: the four things, each with its place on the page).
- 2026-12-14, night, Miguel, two fixes on the same round (local only). The line under the bars is gone: "remove…
  this is AI slop, to put this kind of a small phrase below the section"; no summary line under a section unless he
  gives the words (`under` stays empty in copy.md, the template keeps the slot). The "You get" strips now line up across
  the three step cards ("the horizontal lines are not aligned, so please align them"): the cards share four rows with
  CSS subgrid (picture and week, title, list, strip), so the dashed line, the titles and the strip's top border sit at
  one height, and the strip text starts at its top. Browsers without subgrid keep the earlier layout. On phone and
  tablet the cards stack, one strip at the foot of each. Checked: verify ok, screenshots at 1366, 1024 and 390.
- 2026-12-14, night, Miguel's answers, and the go for a third upload today ("you can update and deploy now"):
  - Subtitle on the landing: unchanged, his "We engineer a system around your offer, connected to your traffic source
    and tools…". I had read "Sub hero, yeah" as a yes to a new one ("We engineer the infrastructure to convert more
    clients…") and built it; Miguel: "This was not the subhero. The subhero was good… I just wanted to mention about
    the system, you know, around your offer." Put back the same night, never live.
  - Bars heading, his words: "We shape your offer and *optimize it for your funnel.*" (a no-break space keeps "your
    funnel." together).
  - "5 spots a month" is a real limit. The VSL's sentence "We only open 5 spots a month." goes where the VSL says it, just
    before the last ask to book: the small line under the closing button (System copy, so /system/ shows it too, same
    Loop Starter offer).
  - Release stays in week 4. "Different strangers" stays as written ("It doesn't really matter if it's real people or
    outside people").
  - Approved as built: the website section with the honest answers, the testimonial lines, the bars that follow the
    scroll, the "You get" strips, the "What if something goes wrong after launch?" card.
  - Still open: support tickets three or five (the page keeps five), his Step 1 wording A or B (the page keeps A).
- 2026-12-14, night, the pen line on the headings (Miguel's screenshot: the orange line ran through "We shape / your offer
  and", above "optimize it for your funnel."). Rough Notation draws once, where the words are at that moment, in the box
  of the nearest positioned parent; the System headings had none, so the line hung from the page, and anything above
  that grew afterwards left it behind. Reproduced in a browser by adding 130 px above the heading after the line was
  drawn: the line moved 130 px away from its words. Headings with a pen are now their own box
  (`position: relative`, system.css); in the same test the line stays under the words (bars heading, hero, at 1280 wide
  and 1.5 zoom). The live site has had the same weakness since the pen came in; it goes out with this upload.
- 2026-12-14, after the third upload (local only, not live): the independent review's two fixes that change no words.
  /system/'s scroll pop-up had thrown since the second upload and never opened: the direct-booking check called
  `hasAttribute` on the plain object the pop-up passes (`lead.js:236`, now `hasAttribute?.(`); it opens the form again
  (checked at 1366 and 390, no errors). The week labels on the step cards keep their last two words together (no-break
  spaces in "then draft", "then build", "go live") and "2–3" whole (a word joiner after the dash), for the narrow
  label column at 990 to 1024 px. The review's word questions (Alice's "from scratch", "the pages" in step 2, step 1's
  strip repeating its last bullet) wait for Miguel.
- 2026-12-14, night, Miguel (local only, not live): "When they click on Talk to Us, is there a way that they can also
  have below the overview of the times available, like at the beginning when they book your call? Can we have an extra
  button and the same kind of structure?" One section first, as the gradual-change rule asks: the free-call section on
  the landing gets the hero's two doors, in the hero's words: "Book your free call" opens the calendar directly
  (`data-book-direct`, source "free call: book directly"), "Have a question first? Write to us." opens the form
  ("free call: question first"). /system/ keeps its one "Talk to us" (the switch is the landing's `vsltop.cta_direct`).
  Chrissy chose form first on 2026-12-10 ("leave us your data, or you can book your call here directly. But first, the
  form"); the form stays one tap away, but this section now leads with the calendar, like the hero. Price, the price's
  end and the closing band keep "Talk to us" until Miguel has seen this one. Checked: both doors at 1366 and 390, no
  errors.
- Same night, Miguel: "When they fill the things on the basket and they put share with us, do we receive the items?"
  Only if they then send the form: the game puts the sorted list into the form (hidden `answers` and the message box).
  Netlify's `lead` form keeps both fields, and its email notification carries them. The CRM's intake keeps name,
  contact, interest, source and UTMs only: the message and the list do not reach the CRM.
- 2026-12-14, night, Miguel on the free-call section's two doors: "I think it's good as it is… It works. We can give it a
  try." And: "maybe an additional button… I feel like there is very little buttons." Measured: on a phone the landing is
  about 22 screens, and between the hero's button and the price's "Talk to us" a reader scrolled 9.8 screens with no
  button in the page (6.6 on a laptop). One more, after the four weeks (the reader has just seen what each week gives
  them), with the hero's two doors, centred, landing only (sources "four weeks: book directly" / "four weeks: question
  first"). The longest stretch is now 7.5 screens on a phone (5.5 on a laptop): the testimonials, the game, the bars.
  Checked: both doors at 1366 and 390, no errors. Not live.
- Same night, considered and dropped: the "Have a question first?" link opening WhatsApp instead of the form. Miguel:
  "forget about it. They leave us the data there because everything's connected with the CRM." The link keeps opening
  the form.
- 2026-12-14, night, Miguel: "Is client loop, or is loop starter? We need to have the same exact same name everywhere, you
  know, landing page, VSL, domain." The name is the Loop Starter (owner, 2026-12-13; the VSL says it 22 times; the price
  card says it). "Client Loop" was the landing's working name and showed in three places: the address, the tab and
  link-preview title, and the YouTube title ("The Client Loop — Sansara Media (SDR test)"). Local, not live:
  - the landing lives at /loop-starter/ (`@route`); /client-loop/ forwards there with a 301 and its query string
    (netlify.toml), so ads and shared links keep working; loop.sansara-media.com, once its DNS is fixed, opens
    /loop-starter/;
  - its title: "The Sansara Loop Starter, from discovery to a steady flow of clients" (the System's title with the
    product's name; /system/ keeps its own);
  - unchanged on purpose: the folder and file names, the poster's file name and the Meta event labels ("client loop
    vsl"), which nobody sees and existing audiences count on. Meta has no custom conversion or website audience built
    on the address (both Sansara ad accounts checked, read only).
  - The YouTube title is Miguel's to change in YouTube Studio.
- 2026-12-20, Miguel, the Loop Starter's offer, on /system/ and /loop-starter/ (shared copy; the parked Spanish page stays
  as it is):
  - one funnel, one price in US dollars ($3,150; was €2,500), with a video of up to 3 minutes (we draft the script, the client records, we
    edit). Other funnels, a longer video or a webinar are one line under the lists, "Talk to us" (`price.longer_video`);
  - out of the list: the 5 offer graphics, photo selection and retouch, the launch kit, DM replies. In: the video,
    tracking, and the tickets with "up to five hours in total". The copy line says that we write it;
  - for people with a funnel and people without one: "who already have paying clients" is out of the eyebrow, and Fit
    follows it;
  - a flow drawing of an example funnel after week 1 (`part.map`), not pictures of pages. The follow-up emails have a
    dashed edge and say "Later, as a separate step". Three new icons: video, pay, thanks;
  - the "myself" answer is about building it with AI; "the Loop" is explained once, in the FAQ; "you never touch it" is out;
  - no refund offer on the page; the guarantee card stays the only promise.
- 2026-12-20, Miguel, the client messages: Alice Molteni is added with her clip (copy section Quote 4), full screen in
  the first phone; Alice (Quote 3) is the last phone and her picture plays her clip too. Both play in a pop-up
  (`sy-clip.js`, new), fetched only on a tap. Four phones fit in one row from 1280 px; below that, the row you swipe.
- 2026-12-20, later, Miguel: back to the first price, **$2,800** (the €2,500 the VSL says, "from 2,500 euros", in US
  dollars), with **a video of up to 1 minute** (we draft the script, the client records, we edit). The VSL stays as it
  is, so the page follows it. $3,150 was that price plus two more minutes of video. The drawing says "A video of up to
  1 minute", not a VSL. Out of the list: "Testimonials collected and written up". Kept: two rounds of changes, five
  support tickets (up to five hours). A longer video stays in the `longer_video` line, quoted separately.
- 2026-12-25, the owner ("deliver and implement what you already have in the website, make a release now"), from the
  SEO audit of 2026-12-24 (`agencia/marketing/seo/SEO-PLAN-2026-12-24.md`): the technical pack that changes no word and
  no design. `public/robots.txt` (allow all, names the sitemap); `sitemap.xml` written by the build from the indexable
  pages (not the 404, the lab, a `noindex` page or a page whose canonical is another page; no `lastmod`); every page
  names its one address with a canonical (the build adds it where a page has none; the ads landing keeps its canonical
  to `/system/`, the Spanish page its own); Organization data on every page (`_partials/schema-org.html`: name, URL,
  logo, the public mailbox, the Instagram account, the two founders by first name) and the two founders as Person data
  on `/about/`, from the About copy; `npm run verify` now fails on a page without exactly one canonical, on structured
  data that is not valid JSON, and on a sitemap that lists a page it should not; Netlify's own host
  (`sansara-website-v2.netlify.app`, which served a full copy of the site) forwards to the domain. **Left for the
  owner:** whether `/loop-starter/` stays `noindex` with its canonical to `/system/` (decision of 2026-10-10: one body,
  two pages; it means the name "Loop Starter" is not in Google) or becomes the one indexable page; whether the parked
  Spanish page stays indexable; titles and descriptions with the audience word (A/B in the plan, her wording); a
  Service block with the price once a price is on an indexable page. Third deploy of December, on the owner's word.
