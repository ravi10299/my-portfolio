import { Component, signal } from '@angular/core';
import snapshot from './activity.json';
import { Icon } from './ui';
import { me } from './data';

@Component({
  selector: 'rv-activity',
  imports: [Icon],
  templateUrl: './activity.html',
  styleUrl: './activity.scss',
})
export class Activity {
  me = me;
  snapshot = snapshot;
  counts: Record<string, number> = snapshot.counts;
  year = Number(snapshot.asOf.slice(0, 4));
  total = Object.values(this.counts).reduce((n, v) => n + v, 0);
  first = Date.UTC(this.year, 0, 1);
  offset = new Date(this.first).getUTCDay();
  days = Array.from(
    { length: Math.round((Date.UTC(this.year + 1, 0, 1) - this.first) / 86400000) + this.offset },
    (_, i) => {
      const date = new Date(this.first + (i - this.offset) * 86400000);
      const key = date.toISOString().slice(0, 10),
        value = this.counts[key] || 0;
      const label =
        date.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          timeZone: 'UTC',
        }) +
        ' · ' +
        value +
        ' public commit' +
        (value === 1 ? '' : 's');
      return {
        key,
        value,
        label,
        hide: i < this.offset || key > snapshot.asOf,
        month:
          date.getUTCDate() === 1 ? date.toLocaleString('en', { month: 'short', timeZone: 'UTC' }) : '',
        col: 1 + Math.floor(i / 7),
      };
    },
  );
  weeks = Math.ceil(this.days.length / 7);
  caption = signal('');
  full = signal(false);
  formatDate = new Date(snapshot.asOf).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
