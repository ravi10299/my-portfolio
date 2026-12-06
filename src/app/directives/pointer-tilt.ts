import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[appPointerTilt]' })
export class PointerTilt {
  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!window.matchMedia) return;
      const finePointer = window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      );
      let frame = 0;
      let clientX = 0,
        clientY = 0;
      const reset = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        for (const key of ['--tilt-x', '--tilt-y', '--shine-x', '--shine-y'])
          host.style.removeProperty(key);
      };
      const update = () => {
        frame = 0;
        const box = host.getBoundingClientRect();
        if (!box.width || !box.height) return;
        const x = Math.max(0, Math.min(1, (clientX - box.left) / box.width));
        const y = Math.max(0, Math.min(1, (clientY - box.top) / box.height));
        host.style.setProperty('--tilt-x', (0.5 - y) * 12 + 'deg');
        host.style.setProperty('--tilt-y', (x - 0.5) * 16 + 'deg');
        host.style.setProperty('--shine-x', x * 100 + '%');
        host.style.setProperty('--shine-y', y * 100 + '%');
      };
      const move = (event: PointerEvent) => {
        if (!finePointer.matches || event.pointerType === 'touch') return;
        clientX = event.clientX;
        clientY = event.clientY;
        if (!frame) frame = requestAnimationFrame(update);
      };
      host.addEventListener('pointermove', move, { passive: true });
      host.addEventListener('pointerleave', reset);
      host.addEventListener('pointercancel', reset);
      finePointer.addEventListener('change', reset);
      destroy.onDestroy(() => {
        reset();
        host.removeEventListener('pointermove', move);
        host.removeEventListener('pointerleave', reset);
        host.removeEventListener('pointercancel', reset);
        finePointer.removeEventListener('change', reset);
      });
    });
  }
}
