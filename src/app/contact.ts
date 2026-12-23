import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { me } from './data';
import { Icon, Socials } from './ui';

@Component({
  selector: 'rv-contact',
  imports: [ReactiveFormsModule, Icon, Socials],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  me = me;
  form = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.pattern(/.*\S.*/),
      Validators.maxLength(100),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern(/.+@.+\..+/),
      Validators.maxLength(254),
    ]),
    subject: new FormControl('', [
      Validators.required,
      Validators.pattern(/.*\S.*/),
      Validators.maxLength(150),
    ]),
    message: new FormControl('', [
      Validators.required,
      Validators.pattern(/[\s\S]*\S[\s\S]*/),
      Validators.maxLength(3000),
    ]),
  });
  busy = signal(false);
  result = signal('');
  failed = signal(false);
  draft = signal('');
  clearStatus() {
    this.failed.set(false);
    this.result.set('');
    this.draft.set('');
  }
  invalid(key: keyof typeof this.form.controls) {
    const f = this.form.controls[key];
    return f.invalid && f.touched;
  }
  async submit(event: Event) {
    if (this.busy()) return;
    this.clearStatus();
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.failed.set(true);
      this.result.set('Check the highlighted fields before continuing.');
      (event.target as HTMLFormElement).querySelector<HTMLElement>('.ng-invalid')?.focus();
      return;
    }
    const values = this.form.getRawValue();
    const body = values.message?.trim() + '\n\n' + values.name?.trim() + '\n' + values.email;
    const subject = values.subject!.trim();
    if (!me.contactEndpoint) {
      this.draft.set(subject + '\n\n' + body);
      this.result.set(
        'Draft prepared. Send it from your email app, or copy the text below and email me directly.',
      );
      location.href =
        'mailto:' +
        me.email +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);
      return;
    }
    this.busy.set(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(me.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: controller.signal,
      });
      if (!response.ok || (await response.json()).sent !== true) throw new Error();
      this.result.set('The email service accepted your message. Thank you for writing!');
      this.form.reset();
    } catch {
      this.draft.set(subject + '\n\n' + body);
      this.failed.set(true);
      this.result.set('Delivery could not be confirmed. Please email me directly.');
    } finally {
      clearTimeout(timeout);
      this.busy.set(false);
    }
  }
  async copy(el: HTMLTextAreaElement) {
    try {
      await navigator.clipboard.writeText(el.value);
      this.result.set('Draft copied. Paste it into your email app to send.');
    } catch {
      el.focus();
      el.select();
      this.result.set('Draft selected. Copy the text and paste it into your email app.');
    }
  }
}
