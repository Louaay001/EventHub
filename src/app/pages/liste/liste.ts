import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie, Evenement } from '../../modeles/evenement';
import { CritereTri } from '../../pipes/tri-evenements';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';
import { Favoris } from '../../services/favoris';
import { Session } from '../../services/session';

@Component({
  imports: [CarteEvenement, FiltreEvenements, FormsModule, TriEvenements],
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  readonly evenements = inject(Evenements);
  readonly favoris = inject(Favoris);
  private session = inject(Session);
  private router = inject(Router);
  recherche = '';
  readonly categorie = signal<Categorie | ''>('');
  readonly tri = signal<CritereTri>('dateAsc');

  ajouterFavori(e: Evenement) {
    if (!this.session.connecte()) {
      // Visiteur : redirection vers la connexion, puis retour sur la liste
      this.router.navigate(['/connexion'], { queryParams: { retour: '/evenements' } });
      return;
    }
    this.favoris.ajouter(e.id);
  }

  changerCategorie(event: Event): void {
    this.categorie.set((event.target as HTMLSelectElement).value as Categorie | '');
  }

  changerTri(event: Event): void {
    this.tri.set((event.target as HTMLSelectElement).value as CritereTri);
  }
}
