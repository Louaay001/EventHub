import { Component, inject, signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  imports: [CarteEvenement],
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  readonly evenements = inject(Evenements);
  readonly favoris = signal<number[]>([]);

  basculerFavori(evenement: Evenement): void {
    this.favoris.update((liste) =>
      liste.includes(evenement.id)
        ? liste.filter((id) => id !== evenement.id)
        : [...liste, evenement.id],
    );
  }
}
