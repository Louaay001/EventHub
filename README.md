# EventHub

EventHub est une application de découverte et de réservation d'activités étudiantes à l'ISET. Elle permet de parcourir les événements des clubs, de filtrer et trier la liste, de réserver des places et, avec un compte organisateur, de publier un événement.

## Stack

- Angular CLI 22, composants standalone et nouvelle syntaxe de contrôle (`@if`, `@for`, `@switch`, `@defer`)
- TypeScript, signals, Reactive Forms et CSS écrit pour le projet
- Données de démonstration en mémoire, avec persistance facultative des événements et réservations dans `localStorage`
- Aucun serveur HTTP ni bibliothèque d'interface

## Installation et lancement

```bash
npm install
ng serve
ng build
```

Le serveur de développement est disponible à l'adresse indiquée par Angular CLI (par défaut `http://localhost:4200`). Les tests se lancent avec `npm test -- --watch=false`.

## Comptes de démonstration

| Courriel | Mot de passe | Nom | Rôle |
|---|---|---|---|
| etudiant@iset.tn | etudiant123 | Amine Ben Salah | Étudiant |
| club@iset.tn | club123 | Sarra Mansour | Organisateur |

Ces comptes sont simulés dans le navigateur et ne conviennent pas à une authentification réelle.

## Couverture des exigences

| Exigence | État | Note |
|---|---|---|
| EF-01 | ✅ | En-tête partagé avec navigation réactive et pied de page différé. |
| EF-02 | ✅ | Liste responsive, cartes, catégories, événements terminés et favoris. |
| EF-03 | ✅ | Recherche titre/club, filtre catégorie, tri et trois pipes purs. |
| EF-04 | ✅ | Détail par identifiant, capacité et disponibilité des places. |
| EF-05 | ✅ | Connexion par formulaire réactif et guards de navigation. |
| EF-06 | ✅ | Réservation avec validation du nom, téléphone, places et règlement. |
| EF-07 | ✅ | Liste personnelle, annulation et libération des places. |
| EF-08 | ✅ | Création d'événement réservée au rôle organisateur. |
| EF-09 | ✅ | Route de secours et page 404 avec retour à la liste. |
| EF-10 (bonus) | ✅ | Événements et réservations restaurés et sauvegardés dans `localStorage`. |

## Choix et difficultés

- Le projet a été généré directement dans le dossier de travail `EventHub` existant plutôt que dans un sous-dossier `eventhub`.
- Les dates de démonstration sont des dates locales : les événements passés sont fixés en octobre/novembre 2026 et les événements à venir entre le 15 décembre 2026 et le 28 février 2027. Les événements passés restent visibles et sont marqués « Terminé ».
- Le modèle fourni ne contient pas de montant; l'interface indique donc seulement « Gratuit » ou « Payant ».
- L'authentification est conservée en mémoire et se réinitialise après rechargement. Les événements et réservations, eux, sont conservés dans le stockage local du navigateur.
- Les données de démonstration utilisent des identifiants numériques croissants, calculés à partir de l'identifiant maximal existant.
- Le champ « nom complet » valide au moins deux mots; le nom du compte étudiant préremplit ce champ.
- La persistance locale peut être désactivée ou refusée par le navigateur; les données de démonstration servent alors de repli.

## Sécurité

L'authentification simulée et les guards ne constituent pas une vraie sécurité : le code et l'état s'exécutent côté client et peuvent être modifiés. Une application réelle doit authentifier l'utilisateur et contrôler ses permissions côté serveur à chaque requête.

## Captures d'écran

La liste des captures à prendre manuellement se trouve dans [`docs/README.md`](./docs/README.md). Aucune capture fictive n'est incluse.
