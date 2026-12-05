/* Page behavior: theme switch, copy e-mail, photo dialog, section in view. No dependencies. */
const root = document.documentElement;

/* theme: light by default; the choice is kept between visits */
document.querySelectorAll<HTMLButtonElement>('.theme').forEach((button) =>
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch { /* private mode */ }
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !calm) document.startViewTransition(apply);
    else apply();
  }),
);

/* copy e-mail */
document.querySelectorAll<HTMLButtonElement>('.copy').forEach((button) =>
  button.addEventListener('click', () => {
    const done = () => {
      button.classList.add('done');
      setTimeout(() => button.classList.remove('done'), 1600);
    };
    navigator.clipboard?.writeText(button.dataset.copy ?? '').then(done, done) ?? done();
  }),
);

/* photo: click to see it larger; a click outside the photo closes it */
const dialog = document.querySelector<HTMLDialogElement>('.lightbox');
document.querySelector('.avatar')?.addEventListener('click', () => dialog?.showModal());
dialog?.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

/* print: open the collapsed lists so the paper copy is complete */
addEventListener('beforeprint', () => document.querySelectorAll('details').forEach((d) => (d.open = true)));

/* section in view: marks the top bar link (with one sliding underline) and the phone list */
const tnav = document.querySelector<HTMLElement>('.tnav');
const ink = tnav?.querySelector<HTMLElement>('.ink');
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('.tnav a, .toc a')];
const alias: Record<string, string> = { languages: 'skills', awards: 'skills' };
const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];

function mark(id: string | null) {
  navLinks.forEach((a) => {
    const on = a.hash === `#${id}`;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  const active = tnav?.querySelector<HTMLAnchorElement>(`a[href="#${id}"]`);
  ink?.style.setProperty('--w', active ? `${active.offsetWidth}px` : '0px');
  if (active) ink?.style.setProperty('--x', `${active.offsetLeft}px`);
}

/* the active section is the last one whose top has passed 35% of the screen */
let queued = false;
function update() {
  queued = false;
  const line = innerHeight * 0.35;
  let current: string | null = null;
  for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
  if (innerHeight + scrollY >= root.scrollHeight - 2) current = sections[sections.length - 1]?.id ?? null;
  mark(scrollY < 120 || !current ? null : alias[current] ?? current);
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
addEventListener('resize', update);
update();
