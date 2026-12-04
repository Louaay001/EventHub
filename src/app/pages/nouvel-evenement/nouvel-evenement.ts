import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  imports: [ReactiveFormsModule],
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private readonly formulaireBuilder = inject(FormBuilder);
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);
  readonly categories: Categorie[] = ['atelier', 'conference', 'competition', 'sortie'];
  readonly formulaire = this.formulaireBuilder.nonNullable.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    categorie: this.formulaireBuilder.nonNullable.control<Categorie | ''>('', Validators.required),
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture]],
    capacite: ['', [Validators.required, Validators.min(5), Validators.pattern(/^[0-9]+$/)]],
    gratuit: [false],
  });

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const donnees = this.formulaire.getRawValue();
    const categorie = this.categories.find((option) => option === donnees.categorie);
    if (!categorie) {
      return;
    }
    const nouveau = this.evenements.ajouter({
      ...donnees,
      categorie,
      date: new Date(donnees.date),
      capacite: Number(donnees.capacite),
    });
    void this.router.navigate(['/evenements', nouveau.id]);
  }
}
