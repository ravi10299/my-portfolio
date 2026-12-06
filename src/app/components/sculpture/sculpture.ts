import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { createKnotRenderer } from './knot-renderer';

@Component({
  selector: 'app-sculpture',
  templateUrl: './sculpture.html',
  styleUrl: './sculpture.css',
})
export class Sculpture {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly destroyRef = inject(DestroyRef);
  private renderer: ReturnType<typeof createKnotRenderer> = null;
  private visible = false;
  private frame = 0;
  private lastFrame = 0;
  private yaw = -0.34;
  private pitch = 0.32;
  private pointer: { id: number; x: number; y: number } | null = null;
  readonly ready = signal(false);
  readonly playing = signal(false);

  constructor() {
    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined')
        return;
      const canvas = this.canvas().nativeElement;
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 1.65);
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
        this.draw();
      };
      const init = () => {
        this.renderer = createKnotRenderer(canvas);
        this.ready.set(!!this.renderer);
        resize();
        this.syncLoop();
      };
      const onLost = (event: Event) => {
        event.preventDefault();
        this.renderer = null;
        this.ready.set(false);
        this.syncLoop();
      };
      const onPreference = () => {
        this.playing.set(!motion.matches);
        this.syncLoop();
      };
      this.playing.set(!motion.matches);
      init();
      const resizer = new ResizeObserver(resize);
      resizer.observe(canvas);
      const observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.syncLoop();
      });
      observer.observe(canvas);
      motion.addEventListener('change', onPreference);
      document.addEventListener('visibilitychange', this.syncLoop);
      canvas.addEventListener('webglcontextlost', onLost);
      canvas.addEventListener('webglcontextrestored', init);
      this.destroyRef.onDestroy(() => {
        resizer.disconnect();
        observer.disconnect();
        motion.removeEventListener('change', onPreference);
        document.removeEventListener('visibilitychange', this.syncLoop);
        canvas.removeEventListener('webglcontextlost', onLost);
        canvas.removeEventListener('webglcontextrestored', init);
        cancelAnimationFrame(this.frame);
        this.renderer?.dispose();
      });
    });
  }

  togglePlayback(): void {
    this.playing.update((value) => !value);
    this.syncLoop();
  }

  turn(amount: number): void {
    this.yaw += amount;
    this.draw();
  }

  startDrag(event: PointerEvent): void {
    if (!this.ready() || !event.isPrimary || event.button !== 0) return;
    this.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
    this.syncLoop();
  }

  drag(event: PointerEvent): void {
    if (event.pointerId !== this.pointer?.id) return;
    this.yaw += (event.clientX - this.pointer.x) * 0.01;
    this.pitch = Math.max(
      -1.2,
      Math.min(1.2, this.pitch + (event.clientY - this.pointer.y) * 0.007),
    );
    this.pointer.x = event.clientX;
    this.pointer.y = event.clientY;
    this.draw();
  }

  endDrag(event: PointerEvent): void {
    if (event.pointerId !== this.pointer?.id) return;
    this.pointer = null;
    this.syncLoop();
  }

  private draw(): void {
    this.renderer?.draw(this.yaw, this.pitch);
  }

  private readonly syncLoop = () => {
    cancelAnimationFrame(this.frame);
    this.lastFrame = 0;
    if (this.renderer && this.visible && this.playing() && !this.pointer && !document.hidden) {
      this.frame = requestAnimationFrame(this.animate);
    }
  };

  private readonly animate = (now: number) => {
    const elapsed = now - this.lastFrame;
    if (!this.lastFrame || elapsed >= 1000 / 30) {
      this.yaw += this.lastFrame ? Math.min(elapsed, 80) * 0.00016 : 0;
      this.lastFrame = now;
      this.draw();
    }
    this.frame = requestAnimationFrame(this.animate);
  };
}
