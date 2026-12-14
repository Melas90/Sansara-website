// Lab, 2026-12-04: the questions of /consulting/monthly/ as a WhatsApp chat (styles in faq-chat.css).
// Wraps the existing <details> list in the System page's chat frame; the words stay in copy.md.
// <body data-chat-open>: the whole conversation, each pair appears as it scrolls into view (question, "typing…",
// answer). Without it: tap a question to see the answer, the first one open.
(() => {
  const items = [...document.querySelectorAll('#faq details.fx-item')];
  if (!items.length) return;
  const list = items[0].parentElement;
  // <body data-chat="phones">: the conversation cut into phone screenshots side by side (built further down)
  const phones = document.body.dataset.chat === 'phones';
  // the header of the chat: default avatar and our names (aria-hidden: decoration, the section has its own heading)
  const HEAD = '<div class="sy-wa-head" aria-hidden="true"><svg class="sy-wa-ico" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span class="sy-wa-avatar"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="4"/><path d="M4 21c1.5-4.5 4.5-6 8-6s6.5 1.5 8 6"/></svg></span><span class="sy-wa-who"><strong>Miguel &amp; Chrissy</strong><small>Sansara Media</small></span></div>';
  if (!phones) {
    const frame = document.createElement('div');
    frame.className = 'fq-chat';
    frame.innerHTML = HEAD;
    list.parentNode.insertBefore(frame, list);
    frame.appendChild(list);
    list.classList.add('sy-wa-chat');
  }

  // Long answers as voice notes (owner, 4 Dec: "you can also play audio files, people listen to us; put the long ones
  // and keep [the text] there"). Their own voices, recorded by them, never an AI voice: one file per answer,
  // /assets/audio/pocket-faq/<slug>.mp3 (the list is in docs/pocket-faq-voice-notes.md). The words stay as the transcript:
  // behind "Read it" once the file exists; shown, with a "voice note to record" mark, until then.
  const LONG = 60; // words
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/).slice(0, 8).join('-');
  const bars = (seed) => {
    let h = 0;
    for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return Array.from({ length: 26 }, () => { h = (h * 1103515245 + 12345) >>> 0; return 20 + (h % 80); });
  };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const players = [];
  items.forEach((d) => {
    const a = d.querySelector('.fx-a');
    const p = a && a.querySelector('p');
    if (!p || p.textContent.trim().split(/\s+/).length < LONG) return;
    const id = slug(d.querySelector('summary').textContent);
    const vn = document.createElement('div');
    vn.className = 'fq-voice is-missing';
    vn.innerHTML = '<button type="button" class="fq-play" aria-label="Play the voice note" disabled><svg viewBox="0 0 24 24"><path class="fq-i-play" d="M8 5v14l11-7z"/><path class="fq-i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>'
      + `<span class="fq-wave" aria-hidden="true">${bars(id).map((h) => `<i style="height:${h}%"></i>`).join('')}</span>`
      + '<span class="fq-dur">voice note to record</span>'
      + `<audio preload="metadata" src="/assets/audio/pocket-faq/${id}.mp3"></audio>`;
    a.insertBefore(vn, p);
    const read = document.createElement('button');
    read.type = 'button';
    read.className = 'fq-read';
    read.textContent = 'Read it all';
    // in the phones the long text is cut to a few lines until a voice note exists, so the button shows from the start
    read.hidden = !phones;
    a.classList.add('fq-long');
    a.appendChild(read);
    const au = vn.querySelector('audio');
    const btn = vn.querySelector('.fq-play');
    const dur = vn.querySelector('.fq-dur');
    const wave = [...vn.querySelectorAll('.fq-wave i')];
    players.push(au);
    au.addEventListener('loadedmetadata', () => {
      vn.classList.remove('is-missing');
      a.classList.add('fq-has-audio');
      btn.disabled = false;
      read.hidden = false;
      dur.textContent = mmss(au.duration);
    });
    btn.addEventListener('click', () => {
      if (au.paused) { players.forEach((o) => { if (o !== au) o.pause(); }); au.play(); } else au.pause();
    });
    au.addEventListener('play', () => vn.classList.add('is-playing'));
    au.addEventListener('pause', () => vn.classList.remove('is-playing'));
    au.addEventListener('timeupdate', () => {
      const n = Math.round((au.currentTime / (au.duration || 1)) * wave.length);
      wave.forEach((b, i) => b.classList.toggle('on', i < n));
      dur.textContent = mmss(au.paused ? au.duration : au.currentTime);
    });
    au.addEventListener('ended', () => wave.forEach((b) => b.classList.remove('on')));
    read.addEventListener('click', () => {
      const show = a.classList.toggle('fq-show-text');
      read.textContent = show ? 'Show less' : 'Read it all';
    });
  });

  // Phones (owner, 4 Dec: "like a real WhatsApp conversation: screenshots of the phone, and you put these pieces of
  // chat there, a bit more dynamic"): each phone is filled with the next questions and answers until its screen is
  // full, then the next phone starts; the phones sit side by side and scroll sideways.
  if (phones) {
    const row = document.createElement('div');
    row.className = 'fq-phones fq-chat';
    list.parentNode.insertBefore(row, list);
    const STATUS = '<div class="fq-status" aria-hidden="true"><span>9:41</span><span class="fq-island"></span><span class="fq-sig"><i></i><i></i><i></i><i></i></span></div>';
    const newPhone = () => {
      const ph = document.createElement('div');
      ph.className = 'fq-phone';
      ph.innerHTML = `<div class="fq-phone-in">${STATUS}${HEAD}<div class="sy-wa-chat fq-screen"></div></div>`;
      row.appendChild(ph);
      return ph.querySelector('.fq-screen');
    };
    items.forEach((d) => { d.open = true; });
    let screen = newPhone();
    items.forEach((d) => {
      screen.appendChild(d);
      if (screen.children.length > 1 && screen.scrollHeight > screen.clientHeight + 2) {
        screen = newPhone();
        screen.appendChild(d);
      }
    });
    list.remove();
    const nav = document.createElement('div');
    nav.className = 'fq-nav';
    nav.innerHTML = '<button type="button" aria-label="Previous messages">&#8592;</button><button type="button" aria-label="Next messages">&#8594;</button>';
    row.after(nav);
    const [prev, next] = nav.querySelectorAll('button');
    const step = () => (row.querySelector('.fq-phone')?.getBoundingClientRect().width || 300) + 28;
    prev.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => row.scrollBy({ left: step(), behavior: 'smooth' }));
    document.body.setAttribute('data-chat-open', '');
  }

  const openAll = document.body.hasAttribute('data-chat-open');
  const css = getComputedStyle(document.documentElement);
  const base = parseFloat(css.getPropertyValue('--base')) || 0;
  const speed = parseFloat(css.getPropertyValue('--speed')) || 1;
  const typingFor = (base * 1.4) / speed;
  const motion = () => document.documentElement.classList.contains('motion');

  // question in, "typing…", then the answer
  const say = (d) => {
    d.classList.remove('is-waiting');
    d.classList.add('is-in', 'is-typing');
    window.setTimeout(() => { d.classList.remove('is-typing'); d.classList.add('is-said'); }, typingFor);
  };

  if (openAll) {
    items.forEach((d) => {
      d.open = true;
      // a conversation, not an accordion: tapping a question doesn't hide its answer
      d.querySelector('summary').addEventListener('click', (e) => e.preventDefault());
    });
    if (!motion() || !('IntersectionObserver' in window)) return;
    items.forEach((d) => d.classList.add('is-waiting'));
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        seen.unobserve(en.target);
        say(en.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    items.forEach((d) => seen.observe(d));
    return;
  }

  items[0].open = true;
  items.forEach((d) => d.addEventListener('toggle', () => {
    if (!d.open || !motion() || d.dataset.said) return;
    d.dataset.said = '1';
    say(d);
  }));
  items[0].dataset.said = '1';
})();
