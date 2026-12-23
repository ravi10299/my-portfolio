export function connectMotion(preference: MediaQueryList) {
  const root = document.documentElement;
  const scene = document.querySelector<HTMLElement>('.scene')!;
  const cursor = document.querySelector<HTMLElement>('.cursor')!;
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const stop = new AbortController(),
    signal = stop.signal;
  let x = 0,
    y = 0,
    cx = 0,
    cy = 0,
    raf = 0,
    cleanAnimation = () => {},
    cleanRiver = () => {};
  const mouse = () => {
    cx += (x - cx) * 0.17;
    cy += (y - cy) * 0.17;
    cursor.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)';
    if (!root.classList.contains('paused')) {
      scene.style.setProperty('--shift-x', (cx / innerWidth - 0.5) * -10 + 'px');
      scene.style.setProperty('--shift-y', (cy / innerHeight - 0.5) * -7 + 'px');
    }
    raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(mouse) : 0;
  };
  document.addEventListener(
    'pointermove',
    (e) => {
      if (preference.matches || !fine.matches || e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!cursor.classList.contains('on')) {
        cursor.classList.add('on');
        cx = x;
        cy = y;
      }
      if (!raf) raf = requestAnimationFrame(mouse);
    },
    { signal, passive: true },
  );
  document.addEventListener('pointerleave', () => cursor.classList.remove('on'), { signal });
  for (const el of document.querySelectorAll<HTMLElement>('.magnetic,.tilt')) {
    el.addEventListener(
      'pointermove',
      (e) => {
        if (preference.matches || !fine.matches) return;
        const rect = el.getBoundingClientRect();
        const u = (e.clientX - rect.left) / rect.width - 0.5,
          v = (e.clientY - rect.top) / rect.height - 0.5;
        if (el.classList.contains('tilt')) {
          el.style.setProperty('--rx', -v * 7 + 'deg');
          el.style.setProperty('--ry', u * 9 + 'deg');
        } else el.style.translate = u * 7 + 'px ' + v * 7 + 'px';
      },
      { signal, passive: true },
    );
    el.addEventListener(
      'pointerleave',
      () => {
        el.style.removeProperty('--rx');
        el.style.removeProperty('--ry');
        el.style.removeProperty('translate');
      },
      { signal },
    );
  }
  import('./river').then(({ river }) => {
    if (!signal.aborted) cleanRiver = river(document.querySelector<HTMLCanvasElement>('#river')!);
  });
  let generation = 0;
  const start = async () => {
    const token = ++generation;
    cleanAnimation();
    cursor.classList.remove('on');
    if (preference.matches) return;
    const [{ gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('lenis'),
    ]);
    if (signal.aborted || preference.matches || generation !== token) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = fine.matches
      ? new Lenis({
          autoRaf: true,
          lerp: 0.135,
          smoothWheel: true,
          anchors: { offset: -70 },
          prevent: () => document.body.classList.contains('modal'),
        })
      : null;
    lenis?.on('scroll', ScrollTrigger.update);
    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight) return;
        gsap.from(el, {
          opacity: 0.25,
          y: 22,
          duration: 0.68,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        });
      });
    });
    const refresh = () => ScrollTrigger.refresh();
    document.addEventListener('toggle', refresh, { capture: true, signal });
    cleanAnimation = () => {
      document.removeEventListener('toggle', refresh, true);
      ctx.revert();
      lenis?.destroy();
    };
  };
  preference.addEventListener('change', start, { signal });
  start();
  return () => {
    stop.abort();
    cancelAnimationFrame(raf);
    cleanRiver();
    cleanAnimation();
  };
}
