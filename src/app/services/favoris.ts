import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Favoris {
  private session = inject(Session);

  private _ids = signal<number[]>([]);
  readonly ids = this._ids.asReadonly();
  readonly nombre = computed(() => this._ids().length);

  constructor() {
    // Pas de session => pas de favoris : le compteur repasse à 0 à la déconnexion.
    effect(() => {
      if (!this.session.connecte()) this._ids.set([]);
    });
  }

  ajouter(id: number) {
    // Double sécurité : le service refuse aussi si l'utilisateur n'est pas connecté.
    if (!this.session.connecte() || this._ids().includes(id)) return;
    this._ids.update((l) => [...l, id]);
  }
}
