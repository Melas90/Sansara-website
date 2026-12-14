# Client Loop landing: its own words

<!-- The landing borrows the System's copy (@copy system). Only what differs from /system/ lives here. -->

<!-- Booking: from 2026-10-29 to 2026-12-10 this file held a Booking section with `button: Book your free call`, which made
     every call button on the landing open Calendly straight away ("click the button and choose your time"). On 2026-12-10
     the owner asked for the form first again ("people still like some chit chat… leave us your data, or book your call
     here directly"), so the section moved to system/copy.md without `button:`; the buttons say "Talk to us" as on
     /system/, and the calendar is the choice under the form. To go back to Calendly first, add here:
     ## Booking / button: Book your free call, and drop data-lead-first from client-loop.html. -->

<!-- 2026-12-13 (owner: "YouTube is free"): the new VSL goes under the hero of this landing only, as an unlisted YouTube
     video (_partials/system-body.html, vsl.js). It is off until the video is on YouTube. To switch it on, add:

## Vsl
youtube: <the id from the YouTube link, the 11 characters after "v=" or after "youtu.be/">
poster: /assets/video/client-loop-vsl.jpg   (a 1920 x 1080 frame of the final video, saved in pages/_assets/video/)
label: Play the video: <what she wants it called, for screen readers>
title: <optional: her heading above the video; leave the line out for none>
note: <optional: one small line under the video>
-->

<!-- 2026-12-13 night, Miguel ("continue putting in the video"): on, with the SDR test upload. It plays only once it is
     Unlisted on YouTube (a private video shows "unavailable"). If he keeps the HDR upload, only the id changes
     (wjbboXqWhq8). Poster: his smile at 7.3 s of the hook, 1600 x 900, from the VSL chat's play-button folder. The
     button stays the plain round one until he picks A, B or C.
     2026-12-14, Miguel: "Put the HDR": the HDR upload, Unlisted since 08:25 (the VSL chat). -->

<!-- 2026-12-14, Miguel: the video is the first thing on the landing (lab C, /lab/client-loop-vsl-c/), with his hero words.
     `## Vsltop` replaces `## Vsl` (never both: vsl.js drives the first player on the page). These words win over the
     System's hero.* on this page only; /system/ keeps Chrissy's hero. His reasons, as he gave them: "actually" dropped
     ("doesn't bring much"); the 4 weeks in the big title, "like Atomic Funnels", because in the subtitle "you barely see
     it"; "without losing control" because people don't trust agencies and don't want to hand everything over and not know
     what is happening. The label on the video is his idea, after Atomic's "Step 1: Click to watch this video" (the film
     is 7:36). To go back to the photo hero with the video under it, rename this section to `## Vsl` and take vt-b vt-c
     off <body> in client-loop.html. -->
<!-- 2026-12-14, evening, Miguel, looking at the live page: "You can take image from the unpublished VSL, which is seen
     better. You can see better without the light glare. What happened?" The page played the HDR upload (wjbboXqWhq8).
     On a screen without HDR, YouTube makes its own version of it: darker, the white titles and cards turn grey, and the
     lamp above his head stands out. The SDR upload (vMArDFz46p8, Unlisted, the look approved in the review rounds)
     shows white as white. Compared on YouTube's own stills of both uploads, at the same moments. Back to the SDR id.
     Local only until his go. -->
## Vsltop

youtube: vMArDFz46p8
poster: /assets/video/client-loop-vsl.jpg
label: Play the video
title: The sales funnel your coaching business needs, live *in 4 weeks.*
<!-- 2026-12-14, evening (Miguel, after a lead who already sells read the top as "too oriented to the offer"): the
     subtitle talks about the system around the offer, the traffic source and the tools; "Without losing control." is
     out ("I will remove the thing"). Before: "**Without losing control.** Your offer, made so clear that even someone
     who's never heard of you can't find a reason not to buy or book your service." -->
<!-- 2026-12-14, night: for an hour this read "We engineer the infrastructure to convert more clients: a clearer path and
     less friction to the purchase." (my reading of his "Sub hero, yeah"). Miguel: "This was not the subhero. The
     subhero was good… I just wanted to mention about the system, you know, around your offer." Back to his words. -->
subtitle: We engineer a system around your offer, connected to your traffic source and tools, made so clear that even someone who's never heard of you can't find a reason not to buy or book your service.
start: 1 · Start here
start_note: Watch the video (7 min)
<!-- 2026-12-14, later (Miguel: "Yeah, it's okay. Direct booking call."): this button opens the booking calendar
     straight away (`cta_direct`); every "Talk to us" button keeps the form first. Delete the line to send it to the form. -->
cta: Book your free call
cta_direct: yes
<!-- the second door, under it (Miguel, same day: "Okay, I agree", to the VSL chat's proposal; his first idea was an
     email link): a small link that opens our form, so questions land in the CRM and count as a Lead -->
cta_ask: Have a question first? Write to us.
cta_number: 2

<!-- 2026-12-14, evening (Miguel: "the part of 'So you are building a website' goes together with 'But I could do
     all of this myself', 'But I already have plenty of followers' … that goes to the bottom"): on this landing the
     website answer opens the Honest answers, after the price. Take the section out to put it back under the client
     messages, as on /system/. -->
<!-- 2026-12-14, night, Miguel: "Is client loop, or is loop starter? We need to have the same exact same name
     everywhere, you know, landing page, VSL, domain." The product is the Loop Starter (owner, 2026-12-13; the VSL says it
     22 times). The landing's address is /loop-starter/ (client-loop.html; /client-loop/ forwards there, netlify.toml)
     and its title, the System's with the product's name, is its own here. Was: "The Sansara Client Loop, from discovery
     to a steady flow of clients". The description is the System's, word for word. -->
## Meta

title: The Sansara Loop Starter, from discovery to a steady flow of clients
description: For coaches, entrepreneurs and business owners. A free 30-minute call where we look at your business together and show you where clients are slipping away.

## Order

website: with the honest answers
