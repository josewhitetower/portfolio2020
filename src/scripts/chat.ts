const log = document.querySelector<HTMLElement>('[data-log]');
const list = log?.querySelector<HTMLOListElement>('ol');
const form = document.querySelector<HTMLFormElement>('[data-form]');
const input = form?.querySelector<HTMLInputElement>('input');
const side = document.querySelector<HTMLElement>('#side');
const menu = document.querySelector<HTMLButtonElement>('[data-menu]');
const scrim = document.querySelector<HTMLElement>('[data-scrim]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (side && menu && scrim) {
  const setOpen = (open: boolean) => {
    side.classList.toggle('open', open);
    scrim.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    if (open) side.querySelector<HTMLElement>('a')?.focus();
    else if (side.contains(document.activeElement)) menu.focus();
  };
  menu.addEventListener('click', () => setOpen(!side.classList.contains('open')));
  scrim.addEventListener('click', () => setOpen(false));
  side.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && side.classList.contains('open')) setOpen(false);
  });
}

type Chunk = { path: string; title: string; heading: string; el: HTMLElement; stems: Set<string> };
type Site = { chunks: Chunk[]; docs: Map<string, Document> };

const STOP = new Set(
  'of is in to a an on at by it as or be do i my me we so if the and for are you your what who how where when why with about this that have has did does can tell show give any his him her was were from into out our their they them then than but not yes'.split(
    ' '
  )
);
const stem = (w: string) => (w.length > 5 ? w.slice(0, 5) : w.replace(/s$/, ''));
const words = (text: string) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean).join(' ');
const stems = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((w) => w.length > 1 && !STOP.has(w))
      .map(stem)
  );

const paths = [...new Set(['/', ...[...document.querySelectorAll<HTMLAnchorElement>('[data-pages] a')].map((a) => a.pathname)])];

let sitePromise: Promise<Site> | undefined;
const loadSite = (): Promise<Site> => {
  sitePromise ??= (async () => {
    const fetched = await Promise.all(
      paths.map(async (path) => {
        try {
          const res = await fetch(path);
          return res.ok ? new DOMParser().parseFromString(await res.text(), 'text/html') : undefined;
        } catch {
          return undefined;
        }
      })
    );
    // Insertion follows `paths`, not fetch completion, so ties and chunk credit are stable between loads.
    const docs = new Map<string, Document>();
    paths.forEach((path, i) => {
      const doc = fetched[i];
      if (doc) docs.set(path, doc);
    });
    const chunks: Chunk[] = [];
    const seen = new Set<string>();
    for (const [path, doc] of docs) {
      const title = doc.querySelector('h1')?.textContent?.trim() ?? path;
      for (const el of doc.querySelectorAll<HTMLElement>('[data-chunk]')) {
        const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim();
        const alt = [...el.querySelectorAll('img')].map((i) => i.alt).join(' ');
        if (!text || seen.has(text)) continue;
        seen.add(text);
        const heading = el.querySelector('h1, h2, h3')?.textContent?.trim() || title;
        chunks.push({ path, title, heading, el, stems: stems(`${title} ${el.dataset.chunk} ${text} ${alt}`) });
      }
    }
    return { chunks, docs };
  })();
  return sitePromise;
};

const scoreOf = (q: Set<string>, c: Chunk) => [...q].filter((s) => c.stems.has(s)).length;

const addMsg = (cls: string, build: (li: HTMLLIElement) => void) => {
  const li = document.createElement('li');
  li.className = `msg ${cls}`;
  build(li);
  list?.append(li);
  return li;
};

const addYou = (text: string) =>
  addMsg('you', (li) => {
    const p = document.createElement('p');
    p.textContent = text;
    li.append(p);
  });

const sanitized = (el: HTMLElement) => {
  const copy = el.cloneNode(true) as HTMLElement;
  copy.removeAttribute('data-chunk');
  [copy, ...copy.querySelectorAll('*')].forEach((n) => {
    n.removeAttribute('id');
    n.removeAttribute('aria-labelledby');
  });
  copy.querySelectorAll('h1, h2, h3').forEach((h) => {
    const p = document.createElement('p');
    p.className = 'ans-h';
    p.append(...h.childNodes);
    h.replaceWith(p);
  });
  return copy;
};

const addBot = (blocks: HTMLElement[], source?: { path: string; title: string }, note?: string) => {
  const bot = addMsg('bot', (li) => {
    const av = document.createElement('span');
    av.className = 'av';
    av.setAttribute('aria-hidden', 'true');
    av.textContent = 'JT';
    const body = document.createElement('div');
    body.className = 'body ans';
    if (note) {
      const p = document.createElement('p');
      p.textContent = note;
      body.append(p);
    }
    let list: HTMLUListElement | undefined;
    for (const b of blocks) {
      if (b.tagName !== 'LI') {
        list = undefined;
        body.append(b);
        continue;
      }
      if (!list) {
        list = document.createElement('ul');
        list.className = 'list';
        body.append(list);
      }
      list.append(b);
    }
    if (source) {
      const p = document.createElement('p');
      p.className = 'src';
      p.append('Source: ');
      const a = document.createElement('a');
      a.href = source.path;
      a.textContent = source.title;
      p.append(a);
      body.append(p);
    }
    if (!reduceMotion.matches) [...body.children].forEach((c, i) => {
      c.classList.add('reveal');
      (c as HTMLElement).style.animationDelay = `${i * 90}ms`;
    });
    li.append(av, body);
  });
  return bot;
};

const answer = async (question: string, target?: URL) => {
  const you = addYou(question);
  const typing = reduceMotion.matches
    ? null
    : addMsg('typing', (li) => {
        li.setAttribute('aria-hidden', 'true');
        li.innerHTML = '<span class="dots"><span></span><span></span><span></span></span>';
      });
  you.scrollIntoView({ block: 'start', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  const [site] = await Promise.all([loadSite(), typing ? new Promise((r) => setTimeout(r, 650)) : undefined]);
  typing?.remove();

  if (target && !site.docs.has(target.pathname)) {
    location.assign(target.href);
    return;
  }

  let blocks: HTMLElement[] = [];
  let source: { path: string; title: string } | undefined;
  let note: string | undefined;

  if (target) {
    const doc = site.docs.get(target.pathname);
    const key = target.hash.slice(1);
    const title = doc?.querySelector('h1')?.textContent?.trim() ?? target.pathname;
    const els = key
      ? [...(doc?.querySelectorAll<HTMLElement>(`[data-chunk="${key}"]`) ?? [])]
      : [...(doc?.querySelectorAll<HTMLElement>('main [data-chunk]') ?? [])];
    blocks = els.slice(0, 3).map(sanitized);
    if (els.length > 3) note = `Here is the start of ${title}. ${els.length - 3} more sections are on the page.`;
    source = { path: target.pathname + target.hash, title: (key && els[0]?.querySelector('h1, h2, h3')?.textContent?.trim()) || title };
  } else {
    const q = stems(question);
    const scored = site.chunks.map((c) => ({ c, s: scoreOf(q, c) })).sort((a, b) => b.s - a.s);
    const best = scored[0]?.s ?? 0;
    if (best > 0) {
      const hits = scored.filter((x) => x.s >= best / 2 && x.s > 0).slice(0, 2);
      blocks = hits.map((h) => sanitized(h.c.el));
      source = { path: hits[0].c.path, title: hits[0].c.heading };
    } else {
      note = 'I can only answer from the pages of this site, and I found nothing on that. Try one of the suggested questions below, or ask about work, experience, skills or contact.';
    }
  }
  const bot = addBot(blocks, source, note);
  if (!reduceMotion.matches) bot.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
};

if (log && list && form && input) {
  form.hidden = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    const chip = [...document.querySelectorAll<HTMLAnchorElement>('.chips a[data-ask]')].find(
      (a) => words(a.dataset.ask ?? '') === words(q)
    );
    void (chip ? answer(q, new URL(chip.href)) : answer(q));
  });
  document.querySelector('.chips')?.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-ask]');
    const ev = e as MouseEvent;
    if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
    e.preventDefault();
    void answer(a.dataset.ask ?? a.textContent ?? '', new URL(a.href));
  });
}
