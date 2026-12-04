import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  imports: [DatePipe, RouterLink],
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  readonly liste = computed(() =>
    this.reservations.mesReservations().map((reservation) => ({
      reservation,
      evenement: this.evenements.trouver(reservation.evenementId),
    })),
  );

  annuler(id: number): void {
    this.reservations.annuler(id);
  }
}
