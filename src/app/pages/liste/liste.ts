import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie, Evenement } from '../../modeles/evenement';
import { CritereTri } from '../../pipes/tri-evenements';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  imports: [CarteEvenement, FiltreEvenements, FormsModule, TriEvenements],
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  readonly evenements = inject(Evenements);
  readonly favoris = signal<number[]>([]);
  recherche = '';
  readonly categorie = signal<Categorie | ''>('');
  readonly tri = signal<CritereTri>('dateAsc');

  basculerFavori(evenement: Evenement): void {
    this.favoris.update((liste) =>
      liste.includes(evenement.id)
        ? liste.filter((id) => id !== evenement.id)
        : [...liste, evenement.id],
    );
  }

  changerCategorie(event: Event): void {
    this.categorie.set((event.target as HTMLSelectElement).value as Categorie | '');
  }

  changerTri(event: Event): void {
    this.tri.set((event.target as HTMLSelectElement).value as CritereTri);
  }
}
