# Notes de soutenance — EventHub

Les références pointent vers le code source du dépôt.

## Questions fréquentes

### Pourquoi utiliser `track` dans `@for` ? Que se passe-t-il si l'expression est mauvaise ?

Dans la liste, `track e.id` donne à Angular une identité stable pour chaque événement ([liste.html:36](../src/app/pages/liste/liste.html#L36)). Angular peut ainsi réutiliser le bon élément DOM lorsqu'une liste est filtrée ou mise à jour. Une clé instable ou non unique peut provoquer des recréations DOM inutiles ou associer l'état d'affichage au mauvais élément.

### Qu'est-ce qu'un pipe pur et pourquoi ne pas muter le tableau reçu ?

Les trois pipes sont déclarés purs ([filtre-evenements.ts:4](../src/app/pipes/filtre-evenements.ts#L4), [tri-evenements.ts:7](../src/app/pipes/tri-evenements.ts#L7), [etat-places.ts:3](../src/app/pipes/etat-places.ts#L3)). Angular ne les recalcule que lorsque leurs entrées changent. Le filtre utilise `filter`, qui produit un nouveau tableau ([filtre-evenements.ts:12](../src/app/pipes/filtre-evenements.ts#L12)); le tri copie d'abord le tableau avec `[...evenements]` ([tri-evenements.ts:10](../src/app/pipes/tri-evenements.ts#L10)). Muter l'entrée avec `sort` directement modifierait l'état partagé et pourrait empêcher la détection d'un changement de référence.

### Comment l'identifiant de l'URL atteint-il la page détail ?

La configuration active `withComponentInputBinding()` ([app.config.ts:13](../src/app/app.config.ts#L13)). Le segment `:id` de la route détail est lié à l'input `id` ([detail.ts:16](../src/app/pages/detail/detail.ts#L16)); le signal calculé convertit cette chaîne en nombre et recherche l'événement ([detail.ts:19](../src/app/pages/detail/detail.ts#L19)).

### Le guard protège-t-il réellement les données ?

Non. Le guard redirige une navigation côté client vers la connexion ([auth-guard.ts:5](../src/app/guards/auth-guard.ts#L5)) et le guard organisateur contrôle le rôle côté client ([organisateur-guard.ts:5](../src/app/guards/organisateur-guard.ts#L5)). Un utilisateur peut modifier l'application ou son état. Une vraie application doit authentifier et autoriser chaque requête côté serveur, puis protéger les données dans la couche serveur.

### Comment `placesDisponibles` connaît-il le nombre de places restantes ?

`placesDisponibles(restantes)` est une factory : elle reçoit les places disponibles et retourne un `ValidatorFn` ([places-disponibles.ts:4](../src/app/validateurs/places-disponibles.ts#L4)). La fonction retournée ne reçoit que le contrôle; elle lit `restantes` dans la fermeture créée par la factory ([places-disponibles.ts:5](../src/app/validateurs/places-disponibles.ts#L5)). La page recalcule et remplace ce validateur quand l'événement courant change ([reservation.ts:40](../src/app/pages/reservation/reservation.ts#L40)).

### Pourquoi le compteur d'en-tête réagit-il à une annulation effectuée ailleurs ?

`Reservations` est fourni à la racine et expose `nombre` comme un `computed` basé sur les réservations du compte connecté ([reservations.ts:6](../src/app/services/reservations.ts#L6), [reservations.ts:17](../src/app/services/reservations.ts#L17)). L'en-tête lit ce signal ([en-tete.html:8](../src/app/composants/en-tete/en-tete.html#L8)); `annuler` met à jour le signal partagé et libère les places ([reservations.ts:47](../src/app/services/reservations.ts#L47)). Angular recalcule alors automatiquement le compteur, sans communication directe entre les composants.

### Que se passerait-il si `Reservations` était dans `providers` d'un composant ?

Angular créerait une instance séparée dans l'injecteur de ce composant et de ses descendants. Les autres branches de l'application, comme l'en-tête, pourraient lire une autre liste : le compteur ne refléterait plus la réservation ou l'annulation. Le service `providedIn: 'root'` garantit ici une instance partagée.

## Modifications probables en direct

1. **Ajouter une catégorie `formation`** : étendre l'union `Categorie` dans [`evenement.ts`](../src/app/modeles/evenement.ts), les libellés/couleurs dans [`badge-categorie.html`](../src/app/composants/badge-categorie/badge-categorie.html) et [`badge-categorie.css`](../src/app/composants/badge-categorie/badge-categorie.css), les options de filtre dans [`liste.html`](../src/app/pages/liste/liste.html), et la validation du stockage dans [`evenements.ts`](../src/app/services/evenements.ts).
2. **Changer le seuil d'avertissement de places** : modifier le paramètre par défaut dans [`etat-places.ts`](../src/app/pipes/etat-places.ts).
3. **Limiter les réservations à deux places** : modifier `Validators.max(4)` dans [`reservation.ts`](../src/app/pages/reservation/reservation.ts) ainsi que les attributs et textes correspondants dans [`reservation.html`](../src/app/pages/reservation/reservation.html).
4. **Ajouter un champ obligatoire au formulaire de création** : ajouter le contrôle et son validateur dans [`nouvel-evenement.ts`](../src/app/pages/nouvel-evenement/nouvel-evenement.ts), son label, son input et son message d'erreur dans [`nouvel-evenement.html`](../src/app/pages/nouvel-evenement/nouvel-evenement.html), puis propager la propriété au modèle et au service si elle fait partie des données de l'événement.
