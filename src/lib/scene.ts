import { gsap } from 'gsap';

/**
- Starts the links, the phone menu, scrolled header blur, and the entrance motion.
- Returns a cleanup that removes every listener, frame and tween and resets the page,
- so React StrictMode can mount, unmount and mount again safely.
 */
export function startScene(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector(sel) as T;
  const $$ = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let dead = false;
  const offs: (() => void)[] = [];
  const listen = (target: EventTarget, type: string, fn: EventListener) => {
    target.addEventListener(type, fn);
    offs.push(() => target.removeEventListener(type, fn));
  };
  // every tween lives in this context, so one revert() undoes them all
  const ctx = gsap.context(() => {}, root);
  const anim = (fn: () => void) => { if (!dead) ctx.add(fn); };

  /* ---------- links ---------- */
  // placeholder links stay on the page instead of jumping to the top
  $$<HTMLAnchorElement>('a[href="#"]').forEach((a) => listen(a, 'click', (e) => e.preventDefault()));

  const themeToggle = $<HTMLButtonElement>('#themeToggle');
  const themeRoot = document.documentElement;
  const initialTheme = themeRoot.dataset.theme;
  themeToggle.setAttribute('aria-pressed', String(initialTheme === 'dark'));
  listen(themeToggle, 'click', () => {
    const dark = themeRoot.dataset.theme !== 'dark';
    themeRoot.dataset.theme = dark ? 'dark' : 'light';
    themeToggle.setAttribute('aria-pressed', String(dark));
  });

  /* ---------- phone menu ---------- */
  const sheet = $('#sheet');
  const menuBtn = $<HTMLButtonElement>('#menuBtn');
  const closeBtn = $<HTMLButtonElement>('#menuClose');
  const openMenu = () => {
    sheet.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    if (!reduce) anim(() => {
      gsap.timeline()
        .fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' })
        .fromTo('.sheet nav a, .sheet .sfoot > *', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.05 }, 0.1);
    });
    closeBtn.focus();
  };
  const closeMenu = () => {
    const done = () => {
      sheet.classList.remove('open');
      sheet.style.opacity = '';
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.focus();
    };
    if (reduce) return done();
    anim(() => { gsap.to(sheet, { opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: done }); });
  };
  listen(menuBtn, 'click', openMenu);
  listen(closeBtn, 'click', closeMenu);
  $$('.sheet a').forEach((a) => listen(a, 'click', closeMenu));
  listen(window, 'keydown', (e) => {
    if ((e as KeyboardEvent).key === 'Escape' && sheet.classList.contains('open')) closeMenu();
  });

  /* ---------- fixed header backdrop on scroll ---------- */
  const topBar = $<HTMLElement>('.top');
  const syncHeader = () => {
    topBar.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });
  offs.push(() => window.removeEventListener('scroll', syncHeader));

  /* ---------- entrance ---------- */
  if (!reduce) anim(() => {
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('h1 .ln span', { yPercent: 110, duration: 1.3, stagger: 0.09 }, 0.4)
      .from('.lede', { y: 20, opacity: 0, duration: 1.1 }, 0.8)
      .from('.ctas > *', { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.9)
      .from('.aside', { x: 20, opacity: 0, duration: 1.2 }, 1)
      .from('.foot > *', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 1.05);
  });

  /* ---------- cleanup ---------- */
  return () => {
    dead = true;
    offs.forEach((off) => off());
    ctx.revert();
    sheet.classList.remove('open');
    sheet.style.opacity = '';
    menuBtn.setAttribute('aria-expanded', 'false');
    if (initialTheme === undefined) delete themeRoot.dataset.theme;
    else themeRoot.dataset.theme = initialTheme;
  };
}
