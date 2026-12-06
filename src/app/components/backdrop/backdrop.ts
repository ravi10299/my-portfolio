import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { AmbientMotion } from '../../services/ambient-motion';

@Component({
  selector: 'app-backdrop',
  host: { 'aria-hidden': 'true' },
  template: '<canvas #surface></canvas>',
  styleUrl: './backdrop.css',
})
export class Backdrop {
  private readonly surface = viewChild.required<ElementRef<HTMLCanvasElement>>('surface');
  private readonly motion = inject(AmbientMotion);
  private refresh: (() => void) | undefined;

  constructor() {
    const destroy = inject(DestroyRef);
    effect(() => {
      this.motion.paused();
      this.refresh?.();
    });
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') return;
      const canvas = this.surface().nativeElement;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      let width = 0,
        height = 0,
        phase = 0,
        last = 0,
        frame = 0;
      let rows: { x: number; y: number }[][] = [];

      const draw = () => {
        ctx.clearRect(0, 0, width, height);
        // Project a gently rippled ground plane. Near rows spread farther apart.
        for (let r = 0; r < rows.length; r++) {
          const depth = r / (rows.length - 1);
          const perspective = 0.48 + depth * 0.85;
          for (let c = 0; c < rows[r].length; c++) {
            const u = (c / (rows[r].length - 1) - 0.5) * 3.6;
            const wave =
              Math.sin(u * 4.5 + depth * 4.2 + phase) * 0.072 +
              Math.cos(u * 2.7 - depth * 5 + phase * 0.63) * 0.046;
            const point = rows[r][c];
            point.x = width * (0.5 + u * perspective + (1 - depth) * 0.09);
            point.y = height * (0.42 + 0.68 * depth * depth + wave * perspective + u * 0.055);
          }
        }
        ctx.beginPath();
        for (const row of rows) {
          ctx.moveTo(row[0].x, row[0].y);
          for (const point of row) ctx.lineTo(point.x, point.y);
        }
        for (let c = 0; c < rows[0].length; c++) {
          ctx.moveTo(rows[0][c].x, rows[0][c].y);
          for (const row of rows) ctx.lineTo(row[c].x, row[c].y);
        }
        ctx.strokeStyle = 'rgba(139, 134, 210, .65)';
        ctx.lineWidth = 0.75;
        ctx.stroke();
        ctx.fillStyle = 'rgba(125, 168, 223, .92)';
        for (let r = 2; r < rows.length; r += 4) {
          for (let c = 1; c < rows[r].length; c += 5) {
            const point = rows[r][c];
            ctx.fillRect(point.x - 1, point.y - 1, 2, 2);
          }
        }
      };
      const tick = (now: number) => {
        if (now - last >= 50) {
          phase += Math.min(now - last, 75) * 0.00016;
          last = now;
          draw();
        }
        frame = requestAnimationFrame(tick);
      };
      const sync = () => {
        cancelAnimationFrame(frame);
        if (!width || !height || document.hidden) return;
        draw();
        last = performance.now();
        if (!this.motion.paused()) frame = requestAnimationFrame(tick);
      };
      const resize = () => {
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        rows = Array.from({ length: width < 650 ? 15 : 21 }, () =>
          Array.from({ length: width < 650 ? 27 : 49 }, () => ({ x: 0, y: 0 })),
        );
        sync();
      };
      this.refresh = sync;
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      document.addEventListener('visibilitychange', sync);
      resize();
      destroy.onDestroy(() => {
        this.refresh = undefined;
        cancelAnimationFrame(frame);
        observer.disconnect();
        document.removeEventListener('visibilitychange', sync);
      });
    });
  }
}
