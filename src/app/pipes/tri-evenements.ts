import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { placesRestantes } from '../modeles/evenement-utils';

export type CritereTri = 'dateAsc' | 'dateDesc' | 'placesAsc' | 'placesDesc';

@Pipe({ name: 'triEvenements', standalone: true, pure: true })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    return [...evenements].sort((a, b) => {
      switch (critere) {
        case 'dateDesc':
          return b.date.getTime() - a.date.getTime();
        case 'placesAsc':
          return placesRestantes(a) - placesRestantes(b);
        case 'placesDesc':
          return placesRestantes(b) - placesRestantes(a);
        default:
          return a.date.getTime() - b.date.getTime();
      }
    });
  }
}
