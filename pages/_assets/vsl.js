/* The VSL on the Client Loop landing (owner, 2026-12-13, after Netlify, Vimeo and Bunny were weighed: "YouTube is free").
   An unlisted YouTube video behind our own poster and play button. Nothing loads from YouTube until the visitor presses
   play, so no Google request or cookie before that click; then the player comes from youtube-nocookie.com and starts.
   Like film.js for the old film: counts real watching time (seeking ahead doesn't count) and sends one standard
   ViewContent at 15 s, once per page view, for "watched the video, didn't book" audiences. Ads stay optimised for
   Lead or a booking. If YouTube's player script can't load (a blocker), a plain embed plays instead, untracked.
   2026-12-14 (Miguel: "we want to trace the amount of people that watch the video. When people reproduce it"): two
   custom events as well, for counting and audiences only, never for optimising ads: VslPlay once when the film really
   starts, and VslProgress {percent} once each at 25, 50, 75 and 95 % of the film watched (real watching time, as
   above). The same steps go to Contentsquare as page events where the page has data-hotjar-steps. */
(() => {
  const box = document.querySelector('.sy-vsl-player');
  if (!box) return;
  const id = box.dataset.yt;
  const btn = box.querySelector('.sy-vsl-play');
  const AFTER = 15;
  let watched = 0;
  let last = null;
  let sent = false;
  let timer = null;
  let played = false;
  const marks = [25, 50, 75, 95];
  const custom = (event, data, note) => {
    if (typeof window.fbq === 'function') window.fbq('trackCustom', event, data);
    if (document.body.hasAttribute('data-hotjar-steps')) (window._uxa = window._uxa || []).push(['trackPageEvent', note]);
  };

  const tick = (player) => {
    const t = player.getCurrentTime();
    if (last !== null) {
      const step = t - last;
      if (step > 0 && step < 1.5) watched += step; // a jump (seek) is not watching
    }
    last = t;
    if (!sent && watched >= AFTER) {
      sent = true;
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'ViewContent', { content_name: 'client loop vsl 15s', content_category: document.documentElement.lang || 'en' });
      }
    }
    const length = player.getDuration();
    while (length > 0 && marks.length && watched >= (length * marks[0]) / 100) {
      const percent = marks.shift();
      custom('VslProgress', { content_name: 'client loop vsl', percent }, `VSL: watched ${percent}%`);
    }
  };

  const plain = () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
    f.title = btn.getAttribute('aria-label') || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.append(f);
    box.classList.add('is-playing');
  };

  const start = () => {
    btn.disabled = true;
    const mount = document.createElement('div');
    box.append(mount);
    const make = () => new window.YT.Player(mount, {
      host: 'https://www.youtube-nocookie.com',
      videoId: id,
      playerVars: { autoplay: 1, rel: 0, playsinline: 1 },
      events: {
        onReady: (e) => { box.classList.add('is-playing'); e.target.playVideo(); },
        onStateChange: (e) => {
          clearInterval(timer);
          if (e.data === window.YT.PlayerState.PLAYING) {
            if (!played) { played = true; custom('VslPlay', { content_name: 'client loop vsl' }, 'VSL: play'); }
            timer = setInterval(() => tick(e.target), 500);
          } else last = null;
        },
      },
    });
    if (window.YT && window.YT.Player) { make(); return; }
    const before = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (typeof before === 'function') before(); make(); };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { mount.remove(); plain(); };
    document.head.append(s);
  };

  btn.addEventListener('click', start, { once: true });
})();
