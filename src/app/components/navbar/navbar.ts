import { Component, HostListener, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { AmbientMotion } from '../../services/ambient-motion';
import { ThemeService } from '../../services/theme';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly document = inject(DOCUMENT);
  readonly motion = inject(AmbientMotion);
  readonly theme = inject(ThemeService);
  readonly menuOpen = signal(false);
  readonly activeSection = signal('home');

  readonly links = [
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  selectSection(id: string): void {
    this.activeSection.set(id);
    this.menuOpen.set(false);
  }

  @HostListener('window:scroll')
  updateActiveSection(): void {
    let active = 'home';
    for (const { id } of this.links) {
      const section = this.document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 112) {
        active = id;
      }
    }
    this.activeSection.set(active);
  }

  closeWithEscape(toggle: HTMLButtonElement): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      toggle.focus();
    }
  }
}
