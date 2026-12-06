import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly formBuilder = inject(FormBuilder).nonNullable;

  readonly contactForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.pattern(/\S/)]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  readonly status = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');

  submit(): void {
    if (this.status() === 'sending') return;

    if (this.contactForm.invalid) {
      this.status.set('idle');
      this.contactForm.markAllAsTouched();
      return;
    }

    this.status.set('sending');

    this.http
      .post('https://email-sender-n6dj.onrender.com/api/contact', this.contactForm.getRawValue(), {
        responseType: 'text',
      })
      .pipe(timeout(90000))
      .subscribe({
        next: () => {
          this.contactForm.reset();
          this.status.set('sent');
        },
        error: () => this.status.set('error'),
      });
  }
}
