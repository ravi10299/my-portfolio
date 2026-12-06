import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { AmbientMotion } from '../../services/ambient-motion';

@Component({
  selector: 'app-cursor-light',
  host: { 'aria-hidden': 'true', '[hidden]': 'motion.paused()' },
  template: '<span class="halo"></span><i></i><i></i><i></i>',
  styleUrl: './cursor-light.css',
})
export class CursorLight {
  readonly motion = inject(AmbientMotion);

  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!window.matchMedia) return;
      const enabled = window.matchMedia(
        '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
      );
      const halo = host.querySelector<HTMLElement>('.halo')!;
      const trail = Array.from(host.querySelectorAll('i'), (element) => ({ element, x: 0, y: 0 }));
      let targetX = 0,
        targetY = 0,
        lastMove = 0,
        previousFrame = 0,
        frame = 0;

      const hide = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        host.classList.remove('moving');
      };

      const paint = (now: number) => {
        if (now - lastMove > 180 || this.motion.paused() || !enabled.matches) {
          hide();
          return;
        }
        const follow = 1 - Math.exp(-Math.min(now - previousFrame, 50) / 28);
        previousFrame = now;
        halo.style.translate = targetX + 'px ' + targetY + 'px';
        let x = targetX,
          y = targetY;
        for (const point of trail) {
          point.x += (x - point.x) * follow;
          point.y += (y - point.y) * follow;
          point.element.style.translate = point.x + 'px ' + point.y + 'px';
          x = point.x;
          y = point.y;
        }
        host.classList.add('moving');
        frame = requestAnimationFrame(paint);
      };

      const move = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || !enabled.matches || this.motion.paused()) {
          hide();
          return;
        }
        targetX = event.clientX;
        targetY = event.clientY;
        lastMove = performance.now();
        if (frame) return;
        // Start a new trail at the pointer, including when it re-enters the page.
        for (const point of trail) {
          point.x = targetX;
          point.y = targetY;
        }
        previousFrame = lastMove;
        frame = requestAnimationFrame(paint);
      };

      const listeners = new AbortController();
      const options = { passive: true, signal: listeners.signal };
      document.addEventListener('pointermove', move, options);
      document.documentElement.addEventListener('pointerleave', hide, options);
      document.addEventListener('pointercancel', hide, options);
      document.addEventListener('visibilitychange', hide, options);
      document.addEventListener('keydown', hide, options);
      window.addEventListener('blur', hide, options);
      enabled.addEventListener('change', hide, options);
      destroy.onDestroy(() => {
        hide();
        listeners.abort();
      });
    });
  }
}
