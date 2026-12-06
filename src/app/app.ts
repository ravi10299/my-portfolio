import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { CursorLight } from './components/cursor-light/cursor-light';
import { Backdrop } from './components/backdrop/backdrop';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Experience } from './components/experience/experience';
import { ProjectsComponent } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    Backdrop,
    CursorLight,
    Navbar,
    Hero,
    About,
    Skills,
    Experience,
    ProjectsComponent,
    Contact,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    const host: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            if (!motion.matches) {
              entry.target.animate(
                [
                  { transform: 'translateY(12px)', opacity: 0.65 },
                  { transform: 'none', opacity: 1 },
                ],
                { duration: 420, easing: 'cubic-bezier(.2,.75,.25,1)' },
              );
            }
          }
        },
        { threshold: 0.1 },
      );
      host
        .querySelectorAll('.section-heading,.skill-card,.education,.timeline > li')
        .forEach((element) => observer.observe(element));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
