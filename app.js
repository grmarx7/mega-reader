(function () {
  'use strict';

  const books = self.MEGA_BOOKS || [];
  const SOFT = ['#ffe3d3', '#dff1e1', '#dcebfa', '#f6e4f4', '#fff2c9', '#dff3f1'];
  const CONFETTI = ['#ff6b6b', '#ffc93c', '#4dabf7', '#51cf66', '#b197fc', '#ff922b'];

  const el = (id) => document.getElementById(id);
  const views = { shelf: el('shelf'), reader: el('reader'), warmup: el('warmup'), celebrate: el('celebrate') };

  let book = null;
  let pageIndex = 0;

  function show(name) {
    Object.keys(views).forEach((k) => { views[k].hidden = k !== name; });
  }

  /* ---------- Remembering the page ---------- */

  function loadPage(id) {
    try {
      const n = parseInt(localStorage.getItem('megareader:page:' + id), 10);
      return isNaN(n) ? 0 : n;
    } catch (e) { return 0; }
  }
  function savePage(id, n) {
    try { localStorage.setItem('megareader:page:' + id, String(n)); } catch (e) { /* private mode etc. */ }
  }

  /* ---------- Pictures ---------- */

  function imagePath(b, name) {
    return 'images/' + b.id + '/' + name + '.' + (b.imageType || 'png');
  }
  function pageImage(b, i) {
    return imagePath(b, 'page-' + String(i + 1).padStart(2, '0'));
  }

  // Shows a soft-coloured box with a label until (and unless) the image loads.
  function fillPicture(frame, src, label, colour) {
    frame.textContent = '';
    frame.classList.remove('has-image');
    frame.style.backgroundColor = colour;

    const ph = document.createElement('span');
    ph.className = 'placeholder';
    ph.textContent = label;
    frame.append(ph);

    const img = document.createElement('img');
    img.alt = '';
    img.draggable = false;
    img.onload = () => frame.classList.add('has-image');
    img.onerror = () => img.remove();
    img.src = src;
    frame.append(img);
  }

  /* ---------- Bookshelf ---------- */

  function renderShelf() {
    const list = el('book-list');
    list.textContent = '';
    books.forEach((b, i) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'book-card';

      const frame = document.createElement('div');
      frame.className = 'picture';
      fillPicture(frame, imagePath(b, 'cover'), 'Cover', SOFT[i % SOFT.length]);

      const title = document.createElement('span');
      title.className = 'book-title';
      title.textContent = b.title;

      card.append(frame, title);
      card.addEventListener('click', () => go(startLink(b, loadPage(b.id))));
      list.append(card);
    });
  }

  function showShelf() {
    renderShelf();
    show('shelf');
  }

  /* ---------- Links ----------
     Every screen has its own address:
       #stinky-cat/5    page 5 of that book
       #stinky-cat/end  the celebration screen
       #stinky-cat      carry on where he left off
       (nothing)        the bookshelf
     Buttons and swipes just change the address; route() draws the screen. */

  function pageLink(b, i) { return '#' + b.id + '/' + (i + 1); }

  // A book with a warm-up game starts there when opened at the beginning.
  function startLink(b, i) {
    return b.warmup && i === 0 ? '#' + b.id + '/find' : pageLink(b, i);
  }

  function go(hash) {
    if (location.hash === hash || (!hash && !location.hash)) route();
    else location.hash = hash;
  }

  function route() {
    stopSpeaking();
    el('confetti').textContent = '';
    const m = location.hash.match(/^#([^/]+)(?:\/(\w+))?/);
    const b = m && books.find((x) => x.id === decodeURIComponent(m[1]));
    if (!b) { showShelf(); return; }
    if (m[2] === 'end') { book = b; celebrate(); return; }
    if (m[2] === 'find' && b.warmup) { showWarmup(b); return; }
    const n = parseInt(m[2], 10);
    openBook(b, isNaN(n) ? loadPage(b.id) : n - 1);
  }

  /* ---------- Reading ---------- */

  function openBook(b, startAt) {
    book = b;
    pageIndex = Math.min(Math.max(startAt || 0, 0), b.pages.length - 1);
    show('reader');
    renderPage();
  }

  function renderPage() {
    const total = book.pages.length;

    fillPicture(el('page-picture'), pageImage(book, pageIndex), String(pageIndex + 1), SOFT[pageIndex % SOFT.length]);

    const sentence = el('sentence');
    const fresh = sentence.cloneNode(false); // new node so the fade-in replays
    // Longer pages get smaller text so the picture keeps its space.
    // A line break (\n) in the page text starts a new paragraph.
    const pageText = book.pages[pageIndex];
    fresh.classList.toggle('long', pageText.length > 110);
    fresh.classList.toggle('very-long', pageText.length > 150);
    fresh.classList.toggle('extra-long', pageText.length > 230);
    pageText.split('\n').forEach((para, n) => {
      if (n > 0) {
        const br = document.createElement('span');
        br.className = 'break';
        fresh.append(br);
      }
      para.split(/\s+/).filter(Boolean).forEach((w) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'word';
        btn.textContent = w;
        btn.addEventListener('click', () => sayWord(btn));
        fresh.append(btn);
      });
    });
    sentence.replaceWith(fresh);

    const dots = el('dots');
    dots.textContent = '';
    dots.setAttribute('aria-label', 'Page ' + (pageIndex + 1) + ' of ' + total);
    for (let i = 0; i < total; i++) {
      const d = document.createElement('a');
      d.href = pageLink(book, i);
      d.setAttribute('aria-label', 'Page ' + (i + 1));
      if (i < pageIndex) d.className = 'done';
      if (i === pageIndex) { d.className = 'current'; d.setAttribute('aria-current', 'page'); }
      dots.append(d);
    }

    el('prev').style.visibility = pageIndex === 0 ? 'hidden' : '';
    savePage(book.id, pageIndex);

    if (pageIndex + 1 < total) new Image().src = pageImage(book, pageIndex + 1);
  }

  function turn(delta) {
    if (!book || views.reader.hidden) return;
    const n = pageIndex + delta;
    if (n < 0) return;
    go(n >= book.pages.length ? '#' + book.id + '/end' : pageLink(book, n));
  }

  /* ---------- Warm-up game ----------
     Number words are scattered over the page and he taps every copy of one
     of them (set per book in books.js). The story opens once all are found. */

  function showWarmup(b) {
    book = b;
    const w = b.warmup;
    const total = 20;
    const wanted = Math.min(w.count || 7, total);
    const others = (w.others || []).filter((x) => x !== w.find);

    const words = [];
    for (let i = 0; i < wanted; i++) words.push(w.find);
    for (let i = 0; words.length < total && others.length; i++) words.push(others[i % others.length]);
    for (let i = words.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [words[i], words[j]] = [words[j], words[i]];
    }

    const field = el('warmup-field');
    const count = el('warmup-count');
    const next = el('warmup-next');
    field.textContent = '';
    field.classList.remove('complete');
    count.textContent = '';
    next.hidden = true;
    el('warmup-target').textContent = w.show || w.find;
    for (let i = 0; i < wanted; i++) count.append(document.createElement('span'));

    let found = 0;
    words.forEach((word) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'find-word';
      btn.textContent = word;
      btn.style.setProperty('--dx', Math.round(Math.random() * 30 - 15) + '%');
      btn.style.setProperty('--dy', Math.round(Math.random() * 80 - 40) + '%');
      btn.addEventListener('click', () => {
        if (btn.classList.contains('found')) return;
        if (word === w.find) {
          btn.classList.add('found');
          count.children[found].className = 'done';
          found++;
          if (found === wanted) {
            field.classList.add('complete');
            next.hidden = false;
          }
        } else {
          btn.classList.remove('wrong');
          void btn.offsetWidth; // restart the shake
          btn.classList.add('wrong');
        }
      });
      field.append(btn);
    });

    show('warmup');
  }

  /* ---------- Celebration ---------- */

  function celebrate() {
    savePage(book.id, 0); // finished: start from the beginning next time
    show('celebrate');

    const box = el('confetti');
    box.textContent = '';
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      const size = 8 + Math.random() * 10;
      p.style.left = Math.random() * 100 + '%';
      p.style.width = size + 'px';
      p.style.height = size * 1.5 + 'px';
      p.style.background = CONFETTI[i % CONFETTI.length];
      p.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
      p.style.animationDelay = Math.random() * 2.5 + 's';
      box.append(p);
    }
  }

  /* ---------- Speaking (only ever when tapped) ---------- */

  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let voice = null;
  let speakToken = 0;
  let timers = [];
  let currentUtterance = null; // kept so Safari doesn't drop it mid-speech

  function pickVoice() {
    const all = synth.getVoices();
    const british = all.filter((v) => /^en[-_]GB/i.test(v.lang));
    const liked = ['Daniel', 'Kate', 'Serena', 'Martha', 'Arthur', 'Google UK English'];
    voice = british.find((v) => liked.some((n) => v.name.indexOf(n) === 0)) ||
      british[0] ||
      all.find((v) => /^en/i.test(v.lang)) ||
      null;
  }
  if (synth) {
    pickVoice();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoice);
  } else {
    document.documentElement.classList.add('no-speech');
  }

  function finishSpeaking() {
    speakToken++;
    timers.forEach(clearTimeout);
    timers = [];
    currentUtterance = null;
    document.querySelectorAll('.word.speaking').forEach((w) => w.classList.remove('speaking'));
    el('speak').classList.remove('active');
  }
  function stopSpeaking() {
    if (synth) synth.cancel();
    finishSpeaking();
  }

  function utter(text) {
    stopSpeaking();
    const token = speakToken;
    const live = () => token === speakToken;
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'en-GB';
    u.rate = 0.8;
    const done = () => { if (live()) finishSpeaking(); };
    u.onend = done;
    u.onerror = done;
    timers.push(setTimeout(done, 2000 + text.length * 250)); // in case "end" never arrives
    currentUtterance = u;
    synth.speak(u);
    return { u, live };
  }

  function cleanWord(raw) {
    return raw.replace(/[^A-Za-z0-9'’\-]/g, '').replace(/^['’\-]+|['’\-]+$/g, '');
  }
  function override(clean) {
    return book && book.pronounce && book.pronounce[clean.toLowerCase().replace('’', "'")];
  }

  // Shouty words like "WHOOSH" or "NO" are spoken in lower case so the voice
  // says the word instead of spelling out the letters.
  function speakable(s) {
    return s.replace(/[A-Z]{2,}/g, (w) => w.toLowerCase());
  }

  function sayWord(btn) {
    if (!synth) return;
    const clean = cleanWord(btn.textContent);
    if (!clean) return;
    utter(override(clean) || speakable(clean));
    btn.classList.add('speaking');
  }

  function saySentence() {
    if (!synth) return;
    if (el('speak').classList.contains('active')) { stopSpeaking(); return; }

    const words = Array.from(el('sentence').querySelectorAll('.word'));
    if (!words.length) return;

    // Build the spoken text and remember where each word starts in it.
    const starts = [];
    let text = '';
    words.forEach((w) => {
      const raw = w.textContent;
      const clean = cleanWord(raw);
      const o = override(clean);
      starts.push(text.length);
      text += (o ? raw.replace(clean, o) : speakable(raw)) + ' ';
    });

    const { u, live } = utter(text.trim());
    el('speak').classList.add('active');

    const mark = (i) => words.forEach((w, j) => w.classList.toggle('speaking', j === i));
    mark(0);

    // Best case: the voice tells us when each word starts.
    let heardBoundary = false;
    u.onboundary = (e) => {
      if (!live() || (e.name && e.name !== 'word')) return;
      heardBoundary = true;
      let i = 0;
      for (let k = 0; k < starts.length; k++) if (starts[k] <= e.charIndex) i = k;
      mark(i);
    };

    // Otherwise: estimate the timing from word length.
    u.onstart = () => {
      let t = 0;
      words.forEach((w, i) => {
        if (i > 0) timers.push(setTimeout(() => { if (live() && !heardBoundary) mark(i); }, t));
        const raw = w.textContent;
        t += 230 + raw.length * 70 + (/[,.!?]/.test(raw) ? 280 : 0);
      });
    };
  }

  /* ---------- Controls ---------- */

  el('next').addEventListener('click', () => turn(1));
  el('prev').addEventListener('click', () => turn(-1));
  el('speak').addEventListener('click', saySentence);
  el('home').addEventListener('click', () => go(''));
  el('to-shelf').addEventListener('click', () => go(''));
  el('again').addEventListener('click', () => go(startLink(book, 0)));
  el('warmup-home').addEventListener('click', () => go(''));
  el('warmup-next').addEventListener('click', () => go(pageLink(book, 0)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') turn(1);
    if (e.key === 'ArrowLeft') turn(-1);
  });

  // Swipe left = next page, swipe right = back.
  let touchStart = null;
  views.reader.addEventListener('touchstart', (e) => {
    touchStart = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  views.reader.addEventListener('touchend', (e) => {
    if (!touchStart) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.x;
    const dy = t.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
  window.addEventListener('pagehide', stopSpeaking);

  /* ---------- Start ---------- */

  window.addEventListener('hashchange', route);
  route();

  // Offline support: once the service worker is running, quietly fetch every
  // picture so the whole bookshelf works without wifi.
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
    navigator.serviceWorker.ready.then(() => {
      setTimeout(() => {
        books.forEach((b) => {
          [imagePath(b, 'cover')].concat(b.pages.map((_, i) => pageImage(b, i)))
            .forEach((src) => { fetch(src).catch(() => {}); });
        });
      }, 2000);
    }).catch(() => {});
  }
})();
