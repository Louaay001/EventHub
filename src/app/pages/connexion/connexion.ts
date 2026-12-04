import { Component, inject, input, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  imports: [ReactiveFormsModule],
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  readonly retour = input('');
  private readonly formulaireBuilder = inject(FormBuilder);
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  readonly erreur = signal('');
  readonly formulaire = this.formulaireBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });

  connecter(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();
    if (!this.session.connecter(email, motDePasse)) {
      this.erreur.set('Identifiants incorrects.');
      return;
    }
    void this.router.navigateByUrl(this.retour() || '/evenements');
  }
}
