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
## Vsl
youtube: wjbboXqWhq8
poster: /assets/video/client-loop-vsl.jpg
label: Play the video
