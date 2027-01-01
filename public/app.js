const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];

// Dropdown popovers (Tools, Language, Mobile menu)
const triggers = all('[aria-controls]');
function menu(active) {
  for (const b of triggers) {
    const target = document.getElementById(b.getAttribute('aria-controls'));
    if (target) target.hidden = b !== active;
    b.setAttribute('aria-expanded', String(b === active));
  }
}

triggers.forEach((b) => {
  b.onclick = () => menu(b.getAttribute('aria-expanded') === 'true' ? null : b);
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('[aria-controls]')) menu();
});

document.addEventListener('focusin', (e) => {
  if (!e.target.closest('.pop')) menu();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    triggers.find((b) => b.getAttribute('aria-expanded') === 'true')?.focus();
    menu();
  }
});

// Preserve current hash when switching language
all('#languages a').forEach((a) => {
  const basePath = a.getAttribute('href') || '';
  function update() {
    a.setAttribute('href', basePath + location.hash);
  }
  window.addEventListener('hashchange', update);
  update();
});

// Toolbox category filtering
const select = (a, list) => all(list).forEach((b) => b.setAttribute('aria-pressed', String(a === b)));
for (const b of all('[data-group]')) {
  b.onclick = () => {
    select(b, '[data-group]');
    all('[data-type]').forEach((a) => {
      a.hidden = b.dataset.group !== '0' && a.dataset.type !== b.dataset.group;
    });
  };
}

// Interactive Pixel Owl Mascot controller (perch on Hero console + lost owl on 404)
function createOwlController(el) {
  const mode = el.dataset.owl || 'perch';
  const bubble = el.querySelector('.owl-bubble');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const ACTION_CLASSES = [
    'act-hop',
    'act-celebrate',
    'act-happy',
    'act-tilt-l',
    'act-tilt-r',
    'act-peek',
    'act-nod',
    'act-cheer',
    'act-fly',
    'act-wake',
    'act-ruffle',
    'is-walking',
  ];

  let busy = false;
  let sleeping = false;
  let patrolX = 0;
  let actionToken = 0;
  let actionTimer = null;
  let bubbleTimer = null;
  let blinkTimer = null;
  let idleTimer = null;
  let sleepTimer = null;
  let clickTimes = [];
  let clickIdx = 0;
  let lookRaf = null;
  let pendingPointer = null;

  function setLook(x, y) {
    el.style.setProperty('--owl-look-x', `${x.toFixed(2)}px`);
    el.style.setProperty('--owl-look-y', `${y.toFixed(2)}px`);
  }

  function showBubble(text, ms = 1400) {
    if (!bubble || !text) return;
    clearTimeout(bubbleTimer);
    bubble.textContent = text;
    bubble.classList.add('show');
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), ms);
  }

  function clearActions() {
    clearTimeout(actionTimer);
    for (const cls of ACTION_CLASSES) el.classList.remove(cls);
    el.classList.remove('is-happy');
  }

  function resetSleepTimer() {
    if (reducedMotion || mode !== 'perch') return;
    clearTimeout(sleepTimer);
    sleepTimer = setTimeout(enterSleep, 20000);
  }

  function enterSleep() {
    if (busy || document.hidden || reducedMotion) return;
    sleeping = true;
    clearActions();
    el.classList.remove('is-blinking');
    el.classList.add('is-sleeping');
    setLook(0, 0);
  }

  function wakeUp(silent = false) {
    if (!sleeping) {
      resetSleepTimer();
      return;
    }
    sleeping = false;
    el.classList.remove('is-sleeping');
    resetSleepTimer();
    if (!silent && !reducedMotion) {
      playAction('act-wake', 460, { bubbleText: '?!', bubbleMs: 850 });
    }
  }

  function doBlink(forceDouble = false) {
    if (sleeping || el.classList.contains('is-happy') || reducedMotion) return;
    el.classList.add('is-blinking');
    setTimeout(() => {
      el.classList.remove('is-blinking');
      if (forceDouble && !sleeping) {
        setTimeout(() => {
          if (sleeping || el.classList.contains('is-happy')) return;
          el.classList.add('is-blinking');
          setTimeout(() => el.classList.remove('is-blinking'), 115);
        }, 110);
      }
    }, 125);
  }

  function scheduleBlink() {
    if (reducedMotion) return;
    clearTimeout(blinkTimer);
    blinkTimer = setTimeout(() => {
      if (!document.hidden && !sleeping && !busy) {
        doBlink(Math.random() < 0.26);
      }
      scheduleBlink();
    }, 2800 + Math.random() * 3400);
  }

  function playAction(cls, duration, opts = {}) {
    if (sleeping) {
      sleeping = false;
      el.classList.remove('is-sleeping');
    }
    resetSleepTimer();
    if (opts.bubbleText) showBubble(opts.bubbleText, opts.bubbleMs || Math.max(duration, 1200));
    if (reducedMotion) return;

    clearActions();
    const token = ++actionToken;
    busy = true;
    if (opts.happy) el.classList.add('is-happy');
    if (opts.look) setLook(opts.look[0], opts.look[1]);

    // Reflow frame so repeated clicks restart CSS keyframes reliably
    requestAnimationFrame(() => {
      if (token !== actionToken) return;
      requestAnimationFrame(() => {
        if (token !== actionToken) return;
        el.classList.add(cls);
      });
    });

    actionTimer = setTimeout(() => {
      if (token !== actionToken) return;
      el.classList.remove(cls);
      if (opts.happy) el.classList.remove('is-happy');
      if (opts.look) setLook(0, 0);
      busy = false;
    }, duration + 40);
  }

  function doPatrol() {
    if (busy || sleeping || reducedMotion || mode !== 'perch') return;
    const play = el.closest('#play');
    if (!play) return;
    const maxShift = Math.min(110, Math.max(24, Math.floor(play.clientWidth * 0.26)));
    // Choose a target offset distinct enough from current patrolX (negative = left along console edge)
    let target = -Math.round(Math.random() * maxShift);
    if (Math.abs(target - patrolX) < 18) {
      target = patrolX < -maxShift / 2 ? 0 : -Math.round(maxShift * 0.72);
    }
    const delta = target - patrolX;
    const duration = Math.min(1800, Math.max(700, Math.round(Math.abs(delta) * 14)));

    busy = true;
    setLook(delta < 0 ? -2.0 : 2.0, 0.2);
    el.style.setProperty('--owl-walk-ms', `${duration}ms`);
    el.classList.add('is-walking');
    patrolX = target;
    requestAnimationFrame(() => {
      el.style.setProperty('--owl-patrol-x', `${patrolX}px`);
    });

    actionTimer = setTimeout(() => {
      el.classList.remove('is-walking');
      setLook(0, 0);
      busy = false;
      setTimeout(() => doBlink(false), 180);
    }, duration + 60);
  }

  function doGlance() {
    if (busy || sleeping || reducedMotion) return;
    busy = true;
    const dir = Math.random() < 0.5 ? -1 : 1;
    setLook(dir * 2.1, -0.3);
    actionTimer = setTimeout(() => {
      setLook(-dir * 1.9, 0.2);
      actionTimer = setTimeout(() => {
        setLook(0, 0);
        busy = false;
      }, 650);
    }, 700);
  }

  function scheduleIdle() {
    if (reducedMotion) return;
    clearTimeout(idleTimer);
    const delay = mode === 'lost' ? 3200 + Math.random() * 2400 : 5400 + Math.random() * 3800;
    idleTimer = setTimeout(() => {
      if (!document.hidden && !sleeping && !busy) {
        const r = Math.random();
        if (mode === 'lost') {
          if (r < 0.38) {
            playAction('act-tilt-l', 1100, { look: [-2.0, -0.2], bubbleText: '404?', bubbleMs: 1200 });
          } else if (r < 0.72) {
            playAction('act-tilt-r', 1100, { look: [2.0, -0.2], bubbleText: '?!', bubbleMs: 1000 });
          } else {
            doGlance();
          }
        } else {
          if (r < 0.34) {
            doPatrol();
          } else if (r < 0.58) {
            const left = Math.random() < 0.5;
            playAction(left ? 'act-tilt-l' : 'act-tilt-r', 980, {
              look: [left ? -1.8 : 1.8, -0.3],
            });
          } else if (r < 0.8) {
            doGlance();
          } else {
            playAction('act-ruffle', 560);
          }
        }
      }
      scheduleIdle();
    }, delay);
  }

  // Click / Pet interaction + Rapid-Click Fly Easter Egg
  const PET_BUBBLES = ['hoot!', '♪', '200 OK', '<3', '✨'];
  el.addEventListener('click', () => {
    const now = Date.now();
    clickTimes = clickTimes.filter((t) => now - t < 1800);
    clickTimes.push(now);

    if (sleeping) {
      wakeUp(false);
      return;
    }

    if (clickTimes.length >= 4) {
      clickTimes = [];
      playAction('act-fly', 1450, {
        happy: true,
        bubbleText: mode === 'lost' ? 'found me!' : 'wheee!',
        bubbleMs: 1450,
      });
      return;
    }

    const pick = clickIdx++ % 3;
    if (pick === 0) {
      const msg =
        mode === 'lost'
          ? 'home →'
          : PET_BUBBLES[Math.floor(Math.random() * PET_BUBBLES.length)];
      playAction('act-happy', 680, { happy: true, bubbleText: msg, bubbleMs: 1250 });
    } else if (pick === 1) {
      const left = Math.random() < 0.5;
      playAction(left ? 'act-tilt-l' : 'act-tilt-r', 920, {
        look: [left ? -2.0 : 2.0, -0.4],
        bubbleText: mode === 'lost' ? '404?' : 'hoot?',
        bubbleMs: 1100,
      });
    } else {
      playAction('act-cheer', 720, {
        happy: true,
        bubbleText: mode === 'lost' ? 'hoot!' : '200 OK',
        bubbleMs: 1250,
      });
    }
  });

  // Subtle cursor eye tracking (desktop fine-pointer only)
  if (finePointer && !reducedMotion) {
    const scope = el.closest('.hero') || el.closest('.not-found') || document;
    scope.addEventListener(
      'pointermove',
      (e) => {
        if (sleeping) {
          wakeUp(false);
          return;
        }
        resetSleepTimer();
        if (busy) return;
        pendingPointer = { x: e.clientX, y: e.clientY };
        if (lookRaf) return;
        lookRaf = requestAnimationFrame(() => {
          lookRaf = null;
          if (!pendingPointer || busy || sleeping) return;
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.44;
          const dx = pendingPointer.x - cx;
          const dy = pendingPointer.y - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > 520) {
            setLook(0, 0);
            return;
          }
          const scale = Math.min(1, dist / 140);
          const nx = (dx / (dist || 1)) * 2.2 * scale;
          const ny = (dy / (dist || 1)) * 1.5 * scale;
          setLook(nx, ny);
        });
      },
      { passive: true },
    );
  }

  // Wake on keyboard / scroll interaction inside page
  if (!reducedMotion && mode === 'perch') {
    window.addEventListener(
      'keydown',
      () => {
        if (sleeping) wakeUp(true);
        else resetSleepTimer();
      },
      { passive: true },
    );
  }

  scheduleBlink();
  scheduleIdle();
  resetSleepTimer();

  return {
    celebrate(text = '200 OK') {
      playAction('act-celebrate', 740, { happy: true, bubbleText: text, bubbleMs: 1350 });
    },
    peek() {
      playAction('act-peek', 780, { look: [-1.4, 1.4] });
      setTimeout(() => doBlink(false), 180);
    },
    nod(text = '✓') {
      playAction('act-nod', 560, { happy: true, bubbleText: text, bubbleMs: 1100 });
    },
  };
}

const owlControllers = new Map();
for (const owlEl of all('[data-owl]')) {
  owlControllers.set(owlEl, createOwlController(owlEl));
}

// Local interactive hero playground
if ($('#play')) {
  const choose = $('.files select');
  const output = $('output');
  const init = output.textContent;
  const copy = $('#copy');
  const label = $('#copy span');
  const code = $('#play code');
  const run = $('#run');
  const mascotEl = $('#play [data-owl]');
  const owl = mascotEl ? owlControllers.get(mascotEl) : null;

  const examples = [
    [
      'const viewport = {\n  width: window.innerWidth,\n  height: window.innerHeight\n};\n\nconsole.log(viewport);',
      () => `${innerWidth} × ${innerHeight} px`,
    ],
    ['const language =\n  navigator.language;\n\nconsole.log(language);', () => navigator.language],
    [
      'const zone =\n  Intl.DateTimeFormat()\n  .resolvedOptions()\n  .timeZone;\n\nconsole.log(zone);',
      () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    ],
  ];

  let timer;

  function clear() {
    label.textContent = '';
    clearTimeout(timer);
  }

  function render() {
    clear();
    output.textContent = init;
    output.classList.remove('ready');
    code.innerHTML = examples[choose.selectedIndex][0]
      .split('\n')
      .map(
        (line, i) =>
          `<span data-line="${i + 1}">${line.replace(
            /\b(const|window|console|Intl|navigator|log|viewport|language|zone|DateTimeFormat|resolvedOptions)\b/g,
            (x) => `<b class="${x}">${x}</b>`,
          )}</span>`,
      )
      .join('\n');
  }

  choose.onchange = () => {
    render();
    owl?.peek();
  };
  render();

  run.onclick = () => {
    output.textContent = examples[choose.selectedIndex][1]();
    output.classList.add('ready');
    owl?.celebrate('200 OK');
  };

  copy.onclick = async () => {
    clear();
    try {
      await navigator.clipboard.writeText(examples[choose.selectedIndex][0]);
      label.textContent = copy.dataset.ok || 'Copied';
    } catch {
      const r = document.createRange();
      r.selectNodeContents(code);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(r);
      label.textContent = copy.dataset.select || 'Selected';
    }
    owl?.nod('✓');
    timer = setTimeout(clear, 1800);
  };

  document.querySelectorAll('a[href$="#play"]').forEach((a) =>
    a.addEventListener('click', () =>
      requestAnimationFrame(() => choose.focus({ preventScroll: true })),
    ),
  );
}

// Search dialog
const modal = $('dialog');
if (modal) {
  const input = modal.querySelector('input');
  const links = all('.results a');
  const emptyMsg = $('.results p');

  function filterSearch() {
    const q = input.value.trim().toLowerCase();
    for (const a of links) {
      const haystack = `${a.textContent} ${a.pathname} ${a.dataset.terms || ''}`.toLowerCase();
      a.hidden = !haystack.includes(q);
    }
    if (emptyMsg) {
      emptyMsg.hidden = links.some((a) => !a.hidden);
    }
  }

  input.oninput = filterSearch;

  function openSearch() {
    menu();
    input.value = '';
    filterSearch();
    modal.showModal();
    input.focus();
  }

  const searchBtn = $('.search');
  if (searchBtn) searchBtn.onclick = openSearch;

  const closeBtn = $('.close');
  if (closeBtn) closeBtn.onclick = () => modal.close();

  modal.onclick = (e) => {
    if (e.target.closest('a')) modal.close();
    if (e.target !== modal) return;
    const { left, right, top, bottom } = modal.getBoundingClientRect();
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) {
      modal.close();
    }
  };

  function isEditable(el) {
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.open) {
      const isCmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
      const isSlash = e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !isEditable(e.target);
      if (isCmdK || isSlash) {
        e.preventDefault();
        openSearch();
      }
      return;
    }

    const matches = links.filter((a) => !a.hidden);
    if (e.key === 'Enter' && e.target === input) {
      e.preventDefault();
      matches[0]?.click();
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      let idx = matches.indexOf(document.activeElement);
      if (idx === -1 && e.key === 'ArrowUp') idx = matches.length;
      const next = matches[idx + (e.key === 'ArrowDown' ? 1 : -1)] || input;
      next.focus();
    }
  });
}

// Lazy-loaded video facade for YouTube / Bilibili embeds
for (const btn of all('.video-facade[data-embed-url]')) {
  btn.addEventListener('click', () => {
    const url = btn.dataset.embedUrl;
    const title = btn.dataset.videoTitle || 'Video player';
    if (!url) return;
    const iframe = document.createElement('iframe');
    iframe.src = url;
    iframe.title = title;
    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.loading = 'eager';
    btn.replaceWith(iframe);
  });
}

// One-click copy for AI Agent starter prompts on tool pages
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Fall through to execCommand fallback when clipboard permission is unavailable
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  if (!ok) throw new Error('copy_failed');
  return true;
}

for (const btn of all('[data-copy-prompt]')) {
  let resetTimer = null;
  btn.addEventListener('click', async () => {
    const card = btn.closest('.ai-prompt-card');
    const src = card ? card.querySelector('[data-copy-source]') : null;
    const text = src ? src.textContent || '' : '';
    if (!text) return;
    try {
      await copyText(text);
      const copied = btn.dataset.copiedLabel || 'Copied ✓';
      const orig = btn.dataset.copyLabel || 'Copy Prompt';
      btn.textContent = copied;
      btn.classList.add('is-copied');
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove('is-copied');
      }, 2200);
    } catch (_) {
      // Fallback: select the code block so the user can press Ctrl/Cmd+C
      if (src) {
        const range = document.createRange();
        range.selectNodeContents(src);
        const sel = window.getSelection();
        if (sel) {
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    }
  });
}

// Enhance Markdown/Shiki code blocks with top language bar + 1-click Copy button
const articleEl = $('article');
const copyLbl = (articleEl && articleEl.dataset.codeCopy) || 'Copy';
const copiedLbl = (articleEl && articleEl.dataset.codeCopied) || 'Copied ✓';

for (const pre of all('article pre.astro-code')) {
  if (pre.closest('.code-block')) continue;
  const lang = (pre.dataset.language || 'text').toLowerCase();
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block';

  const head = document.createElement('div');
  head.className = 'code-block-head';

  const langSpan = document.createElement('span');
  langSpan.className = 'code-block-lang';
  langSpan.textContent = lang === 'plaintext' ? 'text' : lang;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'code-copy-btn';
  btn.textContent = copyLbl;

  let timer = null;
  btn.addEventListener('click', async () => {
    const codeEl = pre.querySelector('code');
    const text = (codeEl ? codeEl.textContent : pre.textContent) || '';
    if (!text) return;
    try {
      await copyText(text);
      btn.textContent = copiedLbl;
      btn.classList.add('is-copied');
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        btn.textContent = copyLbl;
        btn.classList.remove('is-copied');
      }, 2000);
    } catch (_) {
      // ignore
    }
  });

  head.append(langSpan, btn);
  pre.parentNode.insertBefore(wrapper, pre);
  wrapper.append(head, pre);
}

// Right-sidebar TOC active section highlight on scroll
const tocLinks = all('.toc a[href^="#"]');
if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
  const headingEls = tocLinks
    .map((a) => {
      const id = decodeURIComponent((a.getAttribute('href') || '').slice(1));
      return { link: a, el: id ? document.getElementById(id) : null };
    })
    .filter((item) => item.el);

  const setActive = (activeLink) => {
    for (const a of tocLinks) a.classList.toggle('is-active', a === activeLink);
  };

  if (headingEls.length > 0) {
    setActive(headingEls[0].link);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const match = headingEls.find((item) => item.el === visible[0].target);
          if (match) setActive(match.link);
        }
      },
      { rootMargin: '-90px 0px -70% 0px', threshold: 0 }
    );
    for (const item of headingEls) io.observe(item.el);
  }
}
