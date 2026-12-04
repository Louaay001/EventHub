import { Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS);
  readonly evenements = this._evenements.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._evenements().find((evenement) => evenement.id === id);
  }

  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const id = Math.max(0, ...this._evenements().map((evenement) => evenement.id)) + 1;
    const evenement: Evenement = { ...donnees, id, placesReservees: 0 };
    this._evenements.update((liste) => [...liste, evenement]);
    return evenement;
  }

  ajusterPlaces(id: number, delta: number): void {
    this._evenements.update((liste) =>
      liste.map((evenement) =>
        evenement.id === id
          ? { ...evenement, placesReservees: evenement.placesReservees + delta }
          : evenement,
      ),
    );
  }
}
