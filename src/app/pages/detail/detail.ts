import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { estTermine, placesRestantes } from '../../modeles/evenement-utils';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  imports: [BadgeCategorie, DatePipe, EtatPlaces, RouterLink],
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  readonly id = input.required<string>();
  private readonly evenements = inject(Evenements);
  readonly reservations = inject(Reservations);
  readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  readonly placesRestantes = placesRestantes;
  readonly estTermine = estTermine;
}
