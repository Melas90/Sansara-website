/* A client's clip, played large (2026-12-20).
   A link with data-clip opens the file in a pop-up over the page, with the browser's own controls. The pop-up is built on
   the first tap, so the video is not fetched before anyone asks for it. Without <dialog> the link opens the file itself. */
(() => {
  const links = document.querySelectorAll('a[data-clip]');
  if (!links.length || typeof HTMLDialogElement !== 'function') return;
  let dialog, video, close;
  const build = () => {
    dialog = document.createElement('dialog');
    dialog.className = 'sy-clip';
    video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    close = document.createElement('button');
    close.type = 'button';
    close.className = 'sy-clip-close';
    close.textContent = '\u00d7';
    dialog.append(video, close);
    document.body.append(dialog);
    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => video.pause());
  };
  links.forEach((link) => link.addEventListener('click', (e) => {
    e.preventDefault();
    if (!dialog) build();
    if (video.getAttribute('src') !== link.dataset.clip) {
      const still = link.querySelector('img');
      if (still) video.poster = still.currentSrc || still.src; // her picture until the clip starts, not a black box
      video.src = link.dataset.clip;
    }
    video.setAttribute('aria-label', link.getAttribute('aria-label') || '');
    close.setAttribute('aria-label', link.dataset.clipClose || '');
    dialog.showModal();
    video.play().catch(() => {});
  }));
})();
