import { Component, ElementRef, HostListener, ViewChild, signal, AfterViewInit } from '@angular/core';
import { Icon } from './ui';
import { projects, Project } from './data';
import { Sample } from './sample';

@Component({
  selector: 'rv-work',
  imports: [Icon, Sample],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class Work implements AfterViewInit {
  items = projects;
  project = signal<Project | null>(null);
  mode = signal<'demo' | 'case'>('demo');
  slide = signal(0);
  phone = signal(false);
  zoom = signal(false);
  @ViewChild('sheet', { static: true }) sheet!: ElementRef<HTMLDialogElement>;
  ngAfterViewInit() {
    queueMicrotask(() => this.route());
  }
  @HostListener('window:hashchange')
  route() {
    const match = /^#(case|demo|preview)-([a-z0-9-]+)$/.exec(location.hash);
    const p = projects.find((p) => p.id === match?.[2]);
    if (p) this.show(p, match?.[1] === 'case' ? 'case' : 'demo', false);
    else if (this.sheet.nativeElement.open) this.sheet.nativeElement.close();
  }
  show(p: Project, mode: 'demo' | 'case', write = true) {
    this.project.set(p);
    this.mode.set(mode);
    this.change(0);
    const el = this.sheet.nativeElement;
    if (!el.open) {
      el.showModal();
      document.body.classList.add('modal');
    }
    if (write) history.replaceState(null, '', '#' + mode + '-' + p.id);
    el.scrollTop = 0;
  }
  change(index: number, phone = false) {
    this.slide.set(index);
    this.phone.set(phone);
    this.zoom.set(false);
  }
  finish() {
    document.body.classList.remove('modal');
    if (/^#(case|demo|preview)-/.test(location.hash)) history.replaceState(null, '', '#projects');
    this.project.set(null);
  }
}
