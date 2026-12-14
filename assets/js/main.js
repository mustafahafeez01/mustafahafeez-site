// Preserve links to sections on the former profile homepage.
if (location.pathname === '/' && ['#work', '#journey', '#contact', '#writing'].includes(location.hash)) {
 location.replace(location.hash === '#writing' ? '/blog/#notes' : '/about/' + location.hash);
}

(() => {
 const modal = document.querySelector('#privacy');
 document.querySelectorAll('[data-privacy]').forEach(button => button.addEventListener('click', event => {
  if (!modal || typeof modal.showModal !== 'function') return;
  event?.preventDefault();
  if (modal.classList.contains('privacy-prompt')) modal.close();
  modal.classList.remove('privacy-prompt');
  document.documentElement.classList.remove('analytics-choice-needed');
  const title = modal.querySelector('#privacy-title');
  if (title) title.textContent = 'Privacy & cookies';
  const description = modal.querySelector('[data-privacy-text]');
  if (description) description.textContent = 'Optional Google Analytics uses cookies to measure visits and link clicks after you allow it. Change your choice in Cookie settings.';
  if (!modal.open) { modal.showModal(); modal.querySelector('[data-close]')?.focus(); }
 }));
 const close = () => {modal.close(); document.documentElement.classList.remove('analytics-choice-needed')};
 document.querySelector('[data-close]')?.addEventListener('click', close);
 document.querySelectorAll('[data-consent]').forEach(b => b.addEventListener('click', () => {window.setAnalyticsConsent?.(b.dataset.consent); close();}));
 modal?.addEventListener?.('keydown', event => {
  if (modal.classList.contains('privacy-prompt')) {
   if (event.key === 'Escape') close();
   return;
  }
  if(event.key!=='Tab') return;
  const controls=[...modal.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]')].filter(el=>!el.hidden&&!el.disabled&&el.getClientRects().length);
  const first=controls[0],last=controls.at(-1);
  if(first&&event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
  else if(last&&!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
 });
})();

// Reflect the Services fragment without intercepting any native link navigation.
(() => {
 const nav = document.querySelector('nav[aria-label="Main navigation"][data-active]');
 if (!nav || typeof nav.querySelectorAll !== 'function' || typeof window === 'undefined') return;
 const update = () => {
  if (location.pathname !== '/') return;
  const services = location.hash === '#services';
  nav.dataset.active = services ? 'services' : 'home';
  nav.querySelectorAll('a').forEach(link => {
   const selected = link.getAttribute('href') === (services ? '/#services' : '/');
   if (selected) link.setAttribute('aria-current', services ? 'location' : 'page');
   else link.removeAttribute('aria-current');
  });
 };
 update(); window.addEventListener('hashchange', update); window.addEventListener('pageshow', update);
})();

// Animate only the local selection after an ordinary same-tab page navigation.
// Native links remain immediate, and no preference or navigation data is stored.
(() => {
 const nav = document.querySelector('nav[aria-label="Main navigation"][data-active]');
 if (!nav) return;
 const activation = window.navigation?.activation;
 if (activation?.navigationType !== 'push' || typeof activation.from?.url !== 'string' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const previous = new URL(activation.from.url);
 if (previous.origin !== location.origin) return;
 const routes = {'/': 'home', '/blog/': 'writing', '/about/': 'about'};
 const from = previous.pathname === '/' && previous.hash === '#services' ? 'services' : routes[previous.pathname];
 const to = location.pathname === '/' && location.hash === '#services' ? 'services' : routes[location.pathname];
 const indicator = nav.querySelector('.nav-indicator');
 if (!from || !to || to !== nav.dataset.active || from === to || !indicator?.animate) return;
 const position = active => ({home: 'translateX(0)', writing: 'translateX(calc(200% + 4px))', about: 'translateX(calc(300% + 6px))', services: 'translateX(calc(100% + 2px))'})[active];
 const animation = indicator.animate([{transform: position(from)}, {transform: position(to)}], {duration: 220, easing: 'cubic-bezier(.2,.7,.3,1)'});
 window.addEventListener('pagehide', () => animation.cancel(), {once: true});
})();

// Keep all figures readable without JavaScript. Enhance only multi-image galleries.
(() => {
 document.querySelectorAll('[data-carousel]').forEach(carousel => {
   const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
   const controls = carousel.querySelector('.carousel-controls');
   const status = carousel.querySelector('[data-carousel-status]');
   const scenes = [...carousel.querySelectorAll('[data-carousel-scene]')];
   const sceneControls = carousel.querySelector('.carousel-scenes');
   if (slides.length < 2 || !controls || !status) return;
   let current = 0;
   const show = index => {
     current = (index + slides.length) % slides.length;
     slides.forEach((slide, i) => { slide.hidden = i !== current; });
     scenes.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)));
     status.textContent = `Image ${current + 1} of ${slides.length}`;
   };
   slides.forEach((slide, i) => {
     slide.setAttribute('aria-roledescription', 'slide');
     slide.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
   });
   scenes.forEach((button, i) => button.addEventListener('click', () => show(i)));
   carousel.querySelector('[data-carousel-prev]').addEventListener('click', () => show(current - 1));
   carousel.querySelector('[data-carousel-next]').addEventListener('click', () => show(current + 1));
   carousel.addEventListener('keydown', event => {
     if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
     if (event.target.matches('input, textarea, select, [contenteditable]')) return;
     event.preventDefault();
     show(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1));
   });
   let start;
   const viewport = carousel.querySelector('.carousel-slides');
   viewport.addEventListener('touchstart', event => {
     start = event.touches.length === 1 ? {x: event.touches[0].clientX, y: event.touches[0].clientY} : null;
   }, {passive: true});
   viewport.addEventListener('touchcancel', () => { start = null; }, {passive: true});
   viewport.addEventListener('touchend', event => {
     if (!start || !event.changedTouches.length) return;
     const dx = event.changedTouches[0].clientX - start.x;
     const dy = event.changedTouches[0].clientY - start.y;
     start = null;
     if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
   }, {passive: true});
   controls.hidden = false;
   if (sceneControls) sceneControls.hidden = false;
   show(0);
   if (carousel.hasAttribute('data-carousel-autoplay')) {
     const toggle = carousel.querySelector('[data-carousel-toggle]');
     const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
     let paused = reducedMotion.matches;
     let visible = false;
     let hovering = false;
     let entered = false;
     let entrance;
     let timer;
     const updatePlayback = () => {
       clearInterval(timer);
       const playing = !paused && visible && !hovering && !document.hidden;
       status.setAttribute('aria-live', playing ? 'off' : 'polite');
       toggle.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
       toggle.title = paused ? 'Play slideshow' : 'Pause slideshow';
       toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
       if (playing) timer = setInterval(() => show(current + 1), 5000);
     };
     toggle.addEventListener('click', () => { paused = !paused; updatePlayback(); });
     carousel.addEventListener('mouseenter', () => { hovering = true; updatePlayback(); });
     carousel.addEventListener('mouseleave', () => { hovering = false; updatePlayback(); });
     carousel.addEventListener('focusin', event => {
       if (event.target !== toggle) { paused = true; updatePlayback(); }
     });
     carousel.addEventListener('touchstart', () => { paused = true; updatePlayback(); }, {passive: true});
     document.addEventListener('visibilitychange', updatePlayback);
     reducedMotion.addEventListener('change', () => { paused = true; entrance?.cancel(); updatePlayback(); });
     new IntersectionObserver(entries => {
       visible = entries[0].isIntersecting;
       if (visible && !entered) {
         entered = true;
         if (!reducedMotion.matches) entrance = carousel.animate([{opacity: 0.35}, {opacity: 1}], {duration: 550, easing: 'ease-out'});
       }
       updatePlayback();
     }, {threshold: 0.25}).observe(carousel);
     updatePlayback();
   }
 });
})();

// Sharing uses the canonical public URL, with no third-party widget requests.
(() => {
 const panel = document.querySelector('[data-article-share]');
 if (!panel) return;
 const url = panel.dataset.shareUrl;
 const title = panel.dataset.shareTitle;
 const status = panel.querySelector('[role="status"]');
 const fallback = panel.querySelector('.share-link-fallback');
 const copy = panel.querySelector('[data-copy-article]');
 copy.hidden = false;
 copy.addEventListener('click', async () => {
  try {
   await navigator.clipboard.writeText(url);
   status.textContent = 'Link copied.';
  } catch {
   fallback.hidden = false;
   fallback.focus();
   fallback.select();
   status.textContent = 'Select and copy the link below.';
  }
 });
 const share = panel.querySelector('[data-native-share]');
 if (typeof navigator.share !== 'function') return;
 share.hidden = false;
 share.addEventListener('click', async () => {
  try {
   await navigator.share({title, url});
  } catch (error) {
   if (error.name !== 'AbortError') status.textContent = 'Sharing is unavailable. You can copy the link instead.';
  }
 });
})();

document.querySelectorAll('[data-code-example]').forEach(panel => {
 const button = panel.querySelector('[data-copy-code]');
 const code = panel.querySelector('code');
 const feedback = panel.querySelector('[role="status"]');
 button.hidden = false;
 button.addEventListener('click', async () => {
  try {
   await navigator.clipboard.writeText(code.textContent);
   feedback.textContent = 'Code copied.';
  } catch {
   const selection = window.getSelection();
   const range = document.createRange();
   range.selectNodeContents(code);
   selection.removeAllRanges();
   selection.addRange(range);
   panel.querySelector('pre').focus();
   feedback.textContent = 'Code selected. Use your device’s copy command.';
  }
 });
});

// Original product GIFs autoplay unless reduced motion is requested.
// Pause swaps to a still image; no JavaScript retains the still images.
(() => {
 const panels = document.querySelectorAll('[data-gif-demo]');
 if (!panels.length || typeof window.matchMedia !== 'function') return;
 const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
 panels.forEach(panel => {
  const image = panel.querySelector('[data-gif-src]');
  const button = panel.querySelector('[data-gif-toggle]');
  if (!image || !button) return;
  const heading = panel.querySelector('.eyebrow');
  let playing = !motion.matches;
  const render = () => {
   image.src = playing ? image.dataset.gifSrc : image.dataset.stillSrc;
   button.textContent = playing ? 'Pause animation' : 'Play animation';
   button.setAttribute('aria-label', button.textContent + ': ' + heading.textContent.toLowerCase());
  };
  button.hidden = false;
  button.addEventListener('click', () => { playing = !playing; render(); });
  motion.addEventListener('change', () => { if (motion.matches) { playing = false; render(); } });
  const switchButton = panel.querySelector('[data-demo-switch]');
  const report = panel.querySelector('[data-demo-report]')?.content;
  if (switchButton && report) {
   const caption = panel.querySelector('figcaption');
   const describe = (title, media, description) => ({
    title: title.textContent, alt: media.alt, caption: description.textContent,
    gifSrc: media.dataset.gifSrc, stillSrc: media.dataset.stillSrc
   });
   const workflow = describe(heading, image, caption);
   const reportView = describe(report.querySelector('.eyebrow'), report.querySelector('img'), report.querySelector('[data-demo-caption]'));
   let showingReport = false;
   switchButton.hidden = false;
   switchButton.addEventListener('click', () => {
    showingReport = !showingReport;
    const view = showingReport ? reportView : workflow;
    heading.textContent = view.title;
    image.alt = view.alt;
    image.dataset.gifSrc = view.gifSrc;
    image.dataset.stillSrc = view.stillSrc;
    caption.textContent = view.caption;
    switchButton.textContent = showingReport ? 'Back to workflow' : 'See the report';
    render();
   });
  }
  render();
 });
})();

// Keep keyboard focus clear of the non-modal fixed analytics choice notice.
(() => {
 if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return;
 const rail = document.querySelector('.reader-toc');
 const privacy = document.querySelector('#privacy');
 const roomForFlow = window.matchMedia('(min-height: 480px)');
 const noticeBox = () => privacy?.matches('.privacy-prompt[open]') && privacy.getClientRects()[0];
 const outline = 7; // The 2px outline extends 5px beyond the control.
 const clearRailFocus = (target, notice) => {
  const rect = target.getBoundingClientRect();
  const top = Math.max(0, document.querySelector('.writing-header')?.getBoundingClientRect().bottom ?? 0) + outline + 1;
  const bottom = notice ? notice.top - 12 : document.documentElement.clientHeight - outline - 1;
  const offset = rect.top < top ? rect.top - top : Math.max(0, rect.bottom - bottom);
  // Cancel a pending native focus scroll even when the target is already clear.
  window.scrollBy({top: offset, behavior: 'instant'});
 };
 if (rail && typeof ResizeObserver === 'function') {
  const details = rail.querySelector('details');
  const summary = details.querySelector('summary');
  const lastLink = details.querySelector('li:last-child a');
  const update = () => {
   if (!roomForFlow.matches) {
    rail.classList.remove('is-sticky');
    return;
   }
   const inset = parseFloat(getComputedStyle(rail).getPropertyValue('--reader-toc-inset'));
   const notice = noticeBox();
   const bottom = notice ? notice.top : document.documentElement.clientHeight;
   const lastItem = details.open && lastLink ? lastLink : summary;
   const box = rail.getClientRects()[0];
   const fits = box && inset + lastItem.getBoundingClientRect().bottom - box.top + outline + 1 <= bottom;
   const wasSticky = rail.classList.contains('is-sticky');
   rail.classList.toggle('is-sticky', Boolean(fits));
   const focused = document.activeElement;
   if (wasSticky && !fits && box && rail.contains(focused) && focused.matches(':focus-visible')) {
    clearRailFocus(focused, notice);
   }
  };
  const observer = new ResizeObserver(update);
  observer.observe(details);
  if (privacy) observer.observe(privacy);
  window.addEventListener('resize', update);
  details.addEventListener('toggle', update);
  update();
 }

 // Keep the rail still between pointer down and up when switching links after Tab.
 document.querySelectorAll('.reader-toc').forEach(rail => {
  rail.addEventListener('focusin', event => {
   if (event.target.matches(':focus-visible')) rail.dataset.keyboardRail = '';
  });
  rail.addEventListener('focusout', event => {
   if (!rail.contains(event.relatedTarget)) delete rail.dataset.keyboardRail;
  });
 });
 document.addEventListener('focusin', event => {
  window.requestAnimationFrame(() => {
   const target = event.target;
   if (target !== document.activeElement || !target?.getBoundingClientRect ||
       privacy?.contains(target) || target.closest('header, .writing-skip')) return;
   const inRail = rail?.contains(target);
   const visibleFocus = target.matches(':focus-visible');
   // A link must stay beneath the pointer until release.
   if (inRail && !visibleFocus) return;
   const notice = noticeBox();
   if (roomForFlow.matches && visibleFocus && (inRail || rail?.contains(event.relatedTarget))) {
    clearRailFocus(target, notice);
    return;
   }
   if (!notice) return;
   const rect = target.getBoundingClientRect();
   const top = Math.max(0, document.querySelector('header')?.getBoundingClientRect().bottom ?? 0);
   const bottom = notice.top;
   const spare = bottom - top - rect.height;
   // Share scarce room between both edges. For oversized targets keep the
   // native position if the target already fills the visible area.
   const gap = Math.min(12, Math.max(0, Math.floor(spare / 2)));
   const alignTop = rect.top - top - gap;
   const alignBottom = rect.bottom - bottom + gap;
   // Scroll only to the nearest edge, rounding outwards for fractional pixels.
   const lower = Math.min(alignTop, alignBottom);
   const upper = Math.max(alignTop, alignBottom);
   const delta = lower > 0 ? Math.ceil(lower) : upper < 0 ? Math.floor(upper) : 0;
   if (delta) window.scrollBy({top: delta, behavior: 'instant'});
  });
 });
})();

// External report makes no request until the visitor explicitly loads it.
(() => {
 document.querySelectorAll('[data-embed-demo]').forEach(panel => {
  const open = panel.querySelector('[data-load-demo]');
  const close = panel.querySelector('[data-close-demo]');
  const container = panel.querySelector('[data-demo-container]');
  if (!open || !close || !container) return;
  open.hidden = false;
  open.addEventListener('click', () => {
   if (container.firstChild) return;
   const frame = document.createElement('iframe');
   frame.title = 'Visokio Omniscope public demo catalogue';
   frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms');
   frame.referrerPolicy = 'no-referrer';
   frame.src = 'https://public.omniscope.me/Demos/Catalogue.iox/r/Gallery/?utm_source=mustafa_hafeez&utm_medium=referral&utm_campaign=personal_website&utm_content=about_demo_embed';
   container.append(frame);
   open.hidden = true; close.hidden = false; close.focus();
  });
  close.addEventListener('click', () => {
   container.replaceChildren(); close.hidden = true; open.hidden = false; open.focus();
  });
 });
})();

// Keep the saved titles available while the live feeds refresh near the reading section.
(() => {
 const reading = document.querySelector('[data-colleague-reading]');
 if (!reading) return;
 const button = reading.querySelector('[data-load-feeds]');
 const progress = reading.querySelector('[data-feed-progress]');
 const feeds = [...reading.querySelectorAll('[data-colleague-feed]')];
 const atom = 'http://www.w3.org/2005/Atom';
 const formatDate = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});

 function feedExcerpt(entry, useLeadHeading) {
  const summary = entry.getElementsByTagNameNS(atom, 'summary')[0];
  const template = document.createElement('template');
  let text = summary?.textContent || '';
  // Steve's summary describes the series. The first heading names this week's lead story.
  if (useLeadHeading) {
   const content = entry.getElementsByTagNameNS(atom, 'content')[0];
   if (content?.getAttribute('type') !== 'html') return '';
   template.innerHTML = content.textContent;
   text = template.content.querySelector('h2')?.textContent || '';
  } else if (summary?.getAttribute('type') === 'html') {
   template.innerHTML = text;
   template.content.querySelectorAll('script, style, template').forEach(node => node.remove());
   text = template.content.textContent;
  }
  const words = text.trim().split(/\s+/);
  return words.length > 20 ? words.slice(0, 20).join(' ') + '…' : words.join(' ');
 }

 function parseFeed(xml, feedUrl) {
  const doc = new DOMParser().parseFromString(xml, 'application/xml');
  const root = doc.documentElement;
  if (root.localName !== 'feed' || root.namespaceURI !== atom) return [];
  const seen = new Set();
  const articles = [];
  for (const entry of root.getElementsByTagNameNS(atom, 'entry')) {
   const title = entry.getElementsByTagNameNS(atom, 'title')[0]?.textContent.trim();
   const link = [...entry.getElementsByTagNameNS(atom, 'link')].find(node => ['alternate', null].includes(node.getAttribute('rel')));
   const address = link?.getAttribute('href');
   if (!title || !address) continue;
   let href;
   try {
    href = new URL(address, feedUrl);
   } catch {
    continue;
   }
   if (href.origin !== feedUrl.origin || href.username || href.password || seen.has(href.href)) continue;
   seen.add(href.href);
   const published = entry.getElementsByTagNameNS(atom, 'published')[0]?.textContent.trim();
   const updated = entry.getElementsByTagNameNS(atom, 'updated')[0]?.textContent;
   const publishedAt = Number.isFinite(Date.parse(published)) ? published.match(/^\d{4}-\d{2}-\d{2}(?=T)/)?.[0] : undefined;
   articles.push({title, href: href.href, date: Date.parse(published ?? updated) || 0, publishedAt, entry});
  }
  return articles.sort((a, b) => b.date - a.date).slice(0, 3).map(({title, href, publishedAt, entry}) => ({
   title, href, publishedAt, excerpt: feedExcerpt(entry, feedUrl.hostname === 'steve-spencer.com')
  }));
 }

 async function loadFeed(card, announce) {
  const list = card.querySelector('[data-feed-articles]');
  const status = card.querySelector('[data-feed-status]');
  status.textContent = announce ? 'Loading latest articles…' : '';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 7000);
  try {
   const url = new URL(card.dataset.colleagueFeed);
   const response = await fetch(url, {
    credentials: 'omit',
    cache: announce ? 'no-cache' : 'default',
    referrerPolicy: 'no-referrer',
    redirect: 'error',
    signal: controller.signal
   });
   if (!response.ok) throw new Error('Feed unavailable');
   const articles = parseFeed(await response.text(), url);
   if (!articles.length) throw new Error('Feed has no readable articles');
   const items = articles.map(article => {
    const item = document.createElement('li');
    if (article.publishedAt) {
     const metadata = document.createElement('p');
     const published = document.createElement('time');
     published.dateTime = article.publishedAt;
     published.textContent = formatDate.format(new Date(article.publishedAt + 'T00:00:00Z'));
     metadata.append(published);
     item.append(metadata);
    }
    const link = document.createElement('a');
    const address = new URL(article.href);
    const referral = new URL(card.querySelector('h3 a').href).searchParams;
    referral.set('utm_content', referral.get('utm_content') + '_article');
    for (const [key, value] of referral) address.searchParams.set(key, value);
    link.href = address.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = article.title;
    item.append(link);
    if (article.excerpt) {
     const excerpt = document.createElement('p');
     excerpt.textContent = article.excerpt;
     item.append(excerpt);
    }
    return item;
   });
   const focused = list.contains(document.activeElement) ? document.activeElement.href : null;
   list.replaceChildren(...items);
   if (focused) {
    const links = [...list.querySelectorAll('a')];
    (links.find(link => link.href === focused) || links[0]).focus({preventScroll: true});
   }
   status.textContent = announce ? 'Latest articles loaded.' : '';
  } catch {
   if (announce) status.textContent = 'Could not refresh. The existing articles are still shown.';
  } finally {
   clearTimeout(timeout);
  }
 }

 const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) void refresh(false);
 }, {rootMargin: '0px 0px 160px 0px'}) : null;

 async function refresh(announce) {
  if (button.getAttribute('aria-disabled') === 'true') return;
  observer?.disconnect();
  button.setAttribute('aria-disabled', 'true');
  progress.textContent = 'Checking feeds…';
  try {
   await Promise.all(feeds.map(feed => loadFeed(feed, announce)));
  } finally {
   progress.textContent = '';
   button.removeAttribute('aria-disabled');
  }
 }

 reading.querySelector('[data-feed-action]').hidden = false;
 button.addEventListener('click', () => void refresh(true));
 observer?.observe(reading);
})();
