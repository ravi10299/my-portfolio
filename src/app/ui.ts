import { Component, input } from '@angular/core';
import { socials } from './data';

const paths: Record<string, string> = {
  down: 'M12 3v18m-7-7 7 7 7-7',
  up: 'M12 21V3m7 7-7-7-7 7',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  external: 'M5 19 19 5M6 5h13v13',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  mail: 'M2 5h20v14H2zM2 6l10 7L22 6',
  moon: 'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20',
  menu: 'M2 8h20M7 16h15',
  close: 'M5 5l14 14M5 19 19 5',
  pause: 'M8 5v14m8-14v14',
  play: 'M6 4v16l13-8z',
  plus: 'M4 12h16M12 4v16',
  minus: 'M4 12h16',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  tools: 'm4 5 5 5M14 15l6 6M20 4l-4 4-2-2 4-4a6 6 0 0 0-8 7l-8 8a3.5 3.5 0 0 0 5 5l8-8a6 6 0 0 0 5-10Z',
  database: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0Zm0 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0',
  window: 'M2 4h20v16H2ZM2 9h20M5 6.5h1m2 0h1',
  shield: 'M12 2l9 4v5q0 7-9 11-9-4-9-11V6ZM8 12l3 3 5-6',
  server: 'M2 3h20v7H2Zm0 11h20v7H2ZM6 6.5h1M6 17.5h1',
  layers: 'M12 2 1 8l11 6 11-6ZM2 12l10 6 10-6M2 16l10 6 10-6',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  tick: 'M4 12l5 5L20 6',
  copy: 'M9 9h12v12H9zM15 5V3H3v12h2',
  file: 'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h6',
};
@Component({
  selector: 'rv-icon',
  template: `
    @if (paths[name()]) {
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path [attr.d]="paths[name()]" />
      </svg>
    } @else {
      <i
        aria-hidden="true"
        [style.maskImage]="'url(assets/' + (name() === 'leetcode' ? 'tech/' : '') + name() + '.svg)'"
      ></i>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 1.2em;
        height: 1.2em;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      svg,
      i {
        width: 100%;
        height: 100%;
      }
      i {
        background: currentColor;
        mask: center/contain no-repeat;
      }
    `,
  ],
})
export class Icon {
  name = input.required<string>();
  paths = paths;
}
@Component({
  selector: 'rv-socials',
  imports: [Icon],
  template: ` @for (link of links; track link.icon) {
    <a
      [attr.aria-label]="link.name"
      [title]="link.name"
      [href]="link.url"
      [attr.target]="link.icon === 'mail' ? null : '_blank'"
      rel="noopener noreferrer"
      ><rv-icon [name]="link.icon"
    /></a>
  }`,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        gap: clamp(12px, 1.2vw, 24px);
        margin-left: -5px;
      }
      a {
        display: grid;
        place-items: center;
        width: 32px;
        height: 40px;
        font-size: 18px;
        transition:
          transform 0.3s,
          color 0.3s;
      }
      a:hover {
        transform: translateY(-3px);
        color: var(--accent);
      }
    `,
  ],
})
export class Socials {
  links = socials;
}
