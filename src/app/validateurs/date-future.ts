import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const dateFuture: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  if (!control.value) {
    return null;
  }
  const date = new Date(control.value).getTime();
  return Number.isFinite(date) && date >= Date.now() ? null : { dateFuture: true };
};
