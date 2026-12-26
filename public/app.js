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

// Local interactive hero playground
if ($('#play')) {
  const choose = $('.files select');
  const output = $('output');
  const init = output.textContent;
  const copy = $('#copy');
  const label = $('#copy span');
  const code = $('#play code');
  const run = $('#run');
  const mascot = $('.mascot');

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
  let flash;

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

  choose.onchange = render;
  render();

  run.onclick = () => {
    clearTimeout(flash);
    output.textContent = examples[choose.selectedIndex][1]();
    output.classList.add('ready');
    if (mascot) {
      mascot.classList.remove('hop');
      requestAnimationFrame(() => requestAnimationFrame(() => mascot.classList.add('hop')));
      flash = setTimeout(() => mascot.classList.remove('hop'), 600);
    }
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
