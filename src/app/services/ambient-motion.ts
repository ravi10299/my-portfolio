import { Injectable, afterNextRender, computed, DestroyRef, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AmbientMotion {
  private readonly reduced = signal(true);
  private readonly manual = signal<boolean | null>(null);
  readonly paused = computed(() => this.manual() ?? this.reduced());
  readonly available = signal(false);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!window.matchMedia) return;
      const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => {
        this.reduced.set(preference.matches);
        this.manual.set(null);
      };
      update();
      this.available.set(true);
      preference.addEventListener('change', update);
      destroy.onDestroy(() => preference.removeEventListener('change', update));
    });
  }

  toggle(): void {
    this.manual.set(!this.paused());
  }
}
