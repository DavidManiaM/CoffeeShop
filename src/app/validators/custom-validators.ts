import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

const PHONE_PATTERN =
  /^(?:(?:\+|00)[1-9]\d{0,2}[ .-]?)?(?:\(?\d{2,4}\)?[ .-]?)?\d{3,4}[ .-]?\d{3,4}$/;

const BLOCKED_TERMS = ['spam', 'scam', 'fake', 'fraud'];

export const phoneValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = String(control.value ?? '').trim();

  if (!value) {
    return null;
  }

  return PHONE_PATTERN.test(value) ? null : { invalidPhone: true };
};

export const noProfanityValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const value = String(control.value ?? '').toLowerCase();

  if (!value) {
    return null;
  }

  const foundTerms = BLOCKED_TERMS.filter((term) => value.includes(term));

  return foundTerms.length > 0
    ? { profanity: { terms: foundTerms } }
    : null;
};
