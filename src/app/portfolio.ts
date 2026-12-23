import { AfterViewInit, Component, HostListener, signal, OnDestroy } from '@angular/core';
import { me, navigation, jobs, skills, education, certifications } from './data';
import { Icon, Socials } from './ui';
import { Work } from './work';
import { Activity } from './activity';
import { Contact } from './contact';
import { connectMotion } from './motion';

@Component({
  selector: 'rv-portfolio',
  imports: [Icon, Socials, Work, Activity, Contact],
  templateUrl: './portfolio.html',
})
export class Portfolio implements AfterViewInit, OnDestroy {
  me = me;
  nav = navigation;
  jobs = jobs;
  skills = skills;
  education = education;
  certificates = certifications;
  current = signal('Home');
  menu = signal(false);
  scrolled = signal(false);
  year = new Date().getFullYear();
  dark = signal(document.documentElement.dataset['theme'] === 'dark');
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  paused = signal(this.reduced.matches);
  dispose?: () => void;
  choose(index: number) {
    document.getElementById('skill-' + index)?.scrollIntoView({ block: 'nearest' });
  }
  swapTheme() {
    this.dark.update((d) => !d);
    const theme = this.dark() ? 'dark' : 'light';
    document.documentElement.dataset['theme'] = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', this.dark() ? '#081324' : '#fae0cd');
    try {
      localStorage.setItem('rv-theme', theme);
    } catch {}
  }
  toggleScene() {
    this.paused.update((p) => !p);
    document.documentElement.classList.toggle('paused', this.paused());
  }
  @HostListener('document:keydown.escape')
  close() {
    if (this.menu()) {
      this.menu.set(false);
      document.getElementById('menu-button')?.focus();
    }
  }
  @HostListener('window:scroll')
  @HostListener('window:resize')
  highlight() {
    this.scrolled.set(scrollY > 24);
    let selected = 'Home';
    for (const item of this.nav) {
      const anchor = document.getElementById(item.toLowerCase());
      if (anchor && anchor.getBoundingClientRect().top <= Math.min(innerHeight * 0.38, 300))
        selected = item;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 3) selected = 'Contact';
    this.current.set(selected);
  }
  changeMotion = () => {
    this.paused.set(this.reduced.matches);
    document.documentElement.classList.toggle('paused', this.paused());
  };
  ngAfterViewInit() {
    this.changeMotion();
    this.reduced.addEventListener('change', this.changeMotion);
    this.dispose = connectMotion(this.reduced);
    requestAnimationFrame(() => {
      const hash = location.hash.slice(1);
      if (hash) document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
      this.highlight();
    });
  }
  ngOnDestroy() {
    this.reduced.removeEventListener('change', this.changeMotion);
    this.dispose?.();
  }
}
