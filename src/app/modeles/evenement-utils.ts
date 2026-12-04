import { Evenement } from './evenement';

export function placesRestantes(evenement: Evenement): number {
  return Math.max(0, evenement.capacite - evenement.placesReservees);
}

export function estTermine(evenement: Evenement): boolean {
  return evenement.date.getTime() < Date.now();
}
