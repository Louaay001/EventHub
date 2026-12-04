import { effect, Injectable, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(this.charger());
  // Les composants lisent l'état; seules les méthodes du service le modifient.
  readonly evenements = this._evenements.asReadonly();

  constructor() {
    effect(() => {
      try {
        localStorage.setItem('eventhub-evenements', JSON.stringify(this._evenements()));
      } catch (erreur) {
        console.error('Impossible de sauvegarder les événements.', erreur);
      }
    });
  }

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

  private charger(): Evenement[] {
    try {
      const donnees = localStorage.getItem('eventhub-evenements');
      if (donnees === null) {
        return EVENEMENTS;
      }
      const valeur: unknown = JSON.parse(donnees);
      if (!Array.isArray(valeur) || !valeur.every(this.estEvenementStocke)) {
        throw new Error('Format de stockage des événements invalide.');
      }
      return valeur.map((evenement) => ({
        ...evenement,
        date: new Date(evenement.date),
      }));
    } catch (erreur) {
      console.error('Impossible de charger les événements enregistrés.', erreur);
      return EVENEMENTS;
    }
  }

  private estEvenementStocke(valeur: unknown): valeur is Omit<Evenement, 'date'> & { date: string } {
    if (typeof valeur !== 'object' || valeur === null) {
      return false;
    }
    const evenement = valeur as Record<string, unknown>;
    const categories: unknown[] = ['atelier', 'conference', 'competition', 'sortie'];
    return (
      typeof evenement['id'] === 'number' &&
      typeof evenement['titre'] === 'string' &&
      typeof evenement['description'] === 'string' &&
      categories.includes(evenement['categorie']) &&
      typeof evenement['club'] === 'string' &&
      typeof evenement['date'] === 'string' &&
      Number.isFinite(new Date(evenement['date']).getTime()) &&
      typeof evenement['lieu'] === 'string' &&
      typeof evenement['capacite'] === 'number' &&
      typeof evenement['placesReservees'] === 'number' &&
      typeof evenement['gratuit'] === 'boolean'
    );
  }
}
