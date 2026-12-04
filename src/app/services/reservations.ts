import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);
  private readonly _liste = signal<Reservation[]>(this.charger());
  // Les composants lisent l'état partagé et passent par les méthodes du service pour le modifier.
  readonly liste = this._liste.asReadonly();
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter((reservation) => reservation.email === email);
  });
  readonly nombre = computed(() => this.mesReservations().length);

  constructor() {
    effect(() => {
      try {
        localStorage.setItem('eventhub-reservations', JSON.stringify(this._liste()));
      } catch (erreur) {
        console.error('Impossible de sauvegarder les réservations.', erreur);
      }
    });
  }

  ajouter(
    donnees: Omit<Reservation, 'id' | 'email' | 'dateReservation'>,
  ): Reservation {
    const email = this.session.utilisateur()?.email;
    if (!email) {
      throw new Error('Une session connectée est nécessaire pour réserver.');
    }
    const reservation: Reservation = {
      ...donnees,
      id: Math.max(0, ...this._liste().map((r) => r.id)) + 1,
      email,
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

  private charger(): Reservation[] {
    try {
      const donnees = localStorage.getItem('eventhub-reservations');
      if (donnees === null) {
        return [];
      }
      const valeur: unknown = JSON.parse(donnees);
      if (!Array.isArray(valeur) || !valeur.every(this.estReservationStockee)) {
        throw new Error('Format de stockage des réservations invalide.');
      }
      return valeur.map((reservation) => ({
        ...reservation,
        dateReservation: new Date(reservation.dateReservation),
      }));
    } catch (erreur) {
      console.error('Impossible de charger les réservations enregistrées.', erreur);
      return [];
    }
  }

  private estReservationStockee(
    valeur: unknown,
  ): valeur is Omit<Reservation, 'dateReservation'> & { dateReservation: string } {
    if (typeof valeur !== 'object' || valeur === null) {
      return false;
    }
    const reservation = valeur as Record<string, unknown>;
    return (
      typeof reservation['id'] === 'number' &&
      typeof reservation['evenementId'] === 'number' &&
      typeof reservation['email'] === 'string' &&
      typeof reservation['nbPlaces'] === 'number' &&
      typeof reservation['telephone'] === 'string' &&
      typeof reservation['dateReservation'] === 'string' &&
      Number.isFinite(new Date(reservation['dateReservation']).getTime())
    );
  }
}
