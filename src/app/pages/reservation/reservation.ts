import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { estTermine, placesRestantes } from '../../modeles/evenement-utils';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation {
  readonly id = input.required<string>();
  private readonly formulaireBuilder = inject(FormBuilder);
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);
  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly confirmation = signal(false);
  readonly placesRestantes = placesRestantes;
  readonly estTermine = estTermine;
  readonly formulaire = this.formulaireBuilder.nonNullable.group({
    nom: [this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet]],
    telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
    nbPlaces: [1, [Validators.required, Validators.min(1), Validators.max(4)]],
    reglement: [false, Validators.requiredTrue],
  });
  readonly dejaReserve = computed(() => {
    const evenement = this.evenement();
    return evenement ? this.reservations.aDejaReserve(evenement.id) : false;
  });

  constructor() {
    effect(() => {
      const evenement = this.evenement();
      const restantes = evenement ? placesRestantes(evenement) : 0;
      const controle = this.formulaire.controls.nbPlaces;
      controle.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        placesDisponibles(restantes),
      ]);
      controle.updateValueAndValidity({ emitEvent: false });
    });
  }

  reserver(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const evenement = this.evenement();
    if (!evenement) {
      return;
    }
    const { nbPlaces, telephone } = this.formulaire.getRawValue();
    this.reservations.ajouter({ evenementId: evenement.id, nbPlaces, telephone });
    this.confirmation.set(true);
    this.formulaire.reset({
      nom: this.session.utilisateur()?.nom ?? '',
      telephone: '',
      nbPlaces: 1,
      reglement: false,
    });
  }
}
