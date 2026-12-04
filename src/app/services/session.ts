import { computed, Injectable, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({ providedIn: 'root' })
export class Session {
  private readonly comptes = [
    {
      email: 'etudiant@iset.tn',
      motDePasse: 'etudiant123',
      nom: 'Amine Ben Salah',
      role: 'etudiant',
    },
    {
      email: 'club@iset.tn',
      motDePasse: 'club123',
      nom: 'Sarra Mansour',
      role: 'organisateur',
    },
  ] as const;
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  // Les composants peuvent lire l'utilisateur sans modifier l'état de session.
  readonly utilisateur = this._utilisateur.asReadonly();
  readonly connecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this._utilisateur()?.role === 'organisateur');

  connecter(email: string, motDePasse: string): boolean {
    const compte = this.comptes.find(
      (c) => c.email === email && c.motDePasse === motDePasse,
    );
    if (!compte) {
      return false;
    }

    this._utilisateur.set({
      email: compte.email,
      nom: compte.nom,
      role: compte.role,
    });
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
