import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Subject, startWith, takeUntil } from 'rxjs';

import { noProfanityValidator, phoneValidator } from '../../validators/custom-validators';

type ContactField = 'name' | 'email' | 'phone' | 'message';

@Component({
  selector: 'app-contact-page',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactPageComponent implements OnInit, OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroy$ = new Subject<void>();

  protected readonly formSubmitted = signal(false);
  protected readonly remainingCharacters = signal(320);

  protected readonly contactForm = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, phoneValidator]],
    message: [
      '',
      [
        Validators.required,
        Validators.minLength(20),
        Validators.maxLength(320),
        noProfanityValidator,
      ],
    ],
  });

  ngOnInit(): void {
    this.contactForm.controls.message.valueChanges
      .pipe(
        startWith(this.contactForm.controls.message.value),
        takeUntil(this.destroy$),
      )
      .subscribe((message) => {
        this.remainingCharacters.set(320 - message.length);
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  protected hasError(field: ContactField, errorCode: string): boolean {
    const control = this.contactForm.controls[field];
    return control.touched && control.hasError(errorCode);
  }

  protected submitForm(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.formSubmitted.set(true);
    this.contactForm.reset({ name: '', email: '', phone: '', message: '' });
    this.remainingCharacters.set(320);
  }

  protected resetFormState(): void {
    this.formSubmitted.set(false);
  }

  protected blockedTerms(): string {
    const profanity = this.contactForm.controls.message.errors?.[
      'profanity'
    ] as { terms?: string[] } | null;

    return profanity?.terms?.join(', ') ?? '';
  }
}
