import { computed, inject, Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);
  private readonly _liste = signal<Reservation[]>([]);
  readonly liste = this._liste.asReadonly();
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter((reservation) => reservation.email === email);
  });
  readonly nombre = computed(() => this.mesReservations().length);

  ajouter(
    donnees: Omit<Reservation, 'id' | 'email' | 'dateReservation'>,
  ): Reservation {
    const reservation: Reservation = {
      ...donnees,
      id: Math.max(0, ...this._liste().map((r) => r.id)) + 1,
      email: this.session.utilisateur()?.email ?? '',
      dateReservation: new Date(),
    };
    this._liste.update((liste) => [...liste, reservation]);
    this.evenements.ajusterPlaces(reservation.evenementId, reservation.nbPlaces);
    return reservation;
  }

  annuler(id: number): void {
    const reservation = this._liste().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.ajusterPlaces(reservation.evenementId, -reservation.nbPlaces);
  }

  aDejaReserve(evenementId: number): boolean {
    return this.mesReservations().some((reservation) => reservation.evenementId === evenementId);
  }
}
