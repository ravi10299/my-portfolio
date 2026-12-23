import { Component, input, signal } from '@angular/core';
import { Icon } from './ui';

@Component({
  selector: 'rv-sample',
  imports: [Icon],
  templateUrl: './sample.html',
  styleUrl: './sample.scss',
})
export class Sample {
  id = input.required<string>();
  mini = input(false);
  selected = signal(0);
  reviewed = signal(false);
  reviews = [
    {
      name: 'Experience',
      text: 'Worked on backend tasks.',
      tip: 'Name the service you built and the people who used it.',
      after: 'Built Spring Boot inventory endpoints for an electrical retailer’s billing team.',
    },
    {
      name: 'Skills',
      text: 'Programming, database, frontend.',
      tip: 'Group skills by the work they support.',
      after: 'Backend · Java and Spring Boot. Data · MySQL. UI · Angular.',
    },
    {
      name: 'Projects',
      text: 'Made a chat app.',
      tip: 'Describe how messages reach clients.',
      after: 'Used WebSocket subscriptions to deliver group messages without a page refresh.',
    },
  ];
  pages = ['Product documentation', 'Travel journal', 'Quarterly report'];
  sizes = ['A4', 'Letter'];
  size = signal(0);
  balance = signal(12500);
  transactions = signal(['Opening balance   +₹12,500']);
  error = signal('');
  money(value: number) {
    return value.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }
  update(amount: number, direction: number) {
    const next = Math.round(100 * (this.balance() + direction * amount)) / 100;
    if (
      !Number.isFinite(amount) ||
      amount < 0.01 ||
      amount > 1000000 ||
      Number(amount.toFixed(2)) !== amount
    ) {
      this.error.set('Enter ₹0.01 to ₹10,00,000 with up to two decimals.');
      return;
    }
    if (next < 0) {
      this.error.set('Insufficient sample balance.');
      return;
    }
    this.error.set('');
    this.balance.set(next);
    this.transactions.update((t) => [
      (direction === 1 ? 'Deposit   +' : 'Withdrawal   −') + '₹' + this.money(amount),
      ...t,
    ]);
  }
  // A local one-page PDF made entirely from predefined sample content.
  exportPage() {
    const title = this.pages[this.selected()];
    const content =
      'BT /F 13 Tf 52 730 Td (Link2PDF    /    ' +
      this.sizes[this.size()] +
      '    /    Sample document) Tj /F 28 Tf 0 -68 Td (' +
      title +
      ') Tj /F 13 Tf 0 -50 Td (' +
      this.description() +
      ') Tj ET';
    const parts = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' +
        (this.size() ? '612 792' : '595 842') +
        '] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
      '<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream',
    ];
    let pdf = '%PDF-1.4\n',
      xref = 'xref\n0 6\n0000000000 65535 f \n';
    parts.forEach((part, i) => {
      xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n';
      pdf += i + 1 + ' 0 obj\n' + part + '\nendobj\n';
    });
    pdf += xref + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + pdf.length + '\n%%EOF';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
    a.download = 'Link2PDF-Sample.pdf';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  description() {
    return [
      'Search your product catalog by name or item code.',
      'A morning walk along the river in Varanasi.',
      'This quarter focused on stock management and order tracking.',
    ][this.selected()];
  }
}
