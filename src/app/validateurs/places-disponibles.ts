import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// La factory capture le nombre de places, car un ValidatorFn ne reçoit que le contrôle.
export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const demande = Number(control.value);
    return demande > restantes ? { placesDisponibles: { restantes } } : null;
  };
}
