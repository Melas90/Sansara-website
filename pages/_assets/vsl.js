/* The VSL on the Client Loop landing (owner, 2026-12-13, after Netlify, Vimeo and Bunny were weighed: "YouTube is free").
   An unlisted YouTube video behind our own poster and play button. Nothing loads from YouTube until the visitor presses
   play, so no Google request or cookie before that click; then the player comes from youtube-nocookie.com and starts.
   Like film.js for the old film: counts real watching time (seeking ahead doesn't count) and sends one standard
   ViewContent at 15 s, once per page view, for "watched the video, didn't book" audiences. Ads stay optimised for
   Lead or a booking. If YouTube's player script can't load (a blocker), a plain embed plays instead, untracked. */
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
          if (e.data === window.YT.PlayerState.PLAYING) timer = setInterval(() => tick(e.target), 500);
          else last = null;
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
