# Le Dé Rouge — le contenu du site

Tous les textes des sept pages, **exactement tels qu’ils sont dans ta maquette Figma** : copie-les sans les retaper, la typographie est déjà juste (apostrophes, espaces insécables avant « : », « ; », « ? »…).

Ce fichier donne aussi ce que les wireframes ne montrent pas en entier : toutes les cartes de la liste, les options des filtres, et pour chaque photo le fichier de `medias/` et ce qu’elle montre (de quoi écrire son `alt`). Les crédits des photos sont dans `CREDITS.md`.

## Les pages

| Page | Fichier | Dans la navigation |
|---|---|---|
| Accueil | `index.html` | Accueil |
| Liste | `jeux.html` | Les jeux |
| Fiche 1 | `lanterne.html` | — |
| Fiche 2 | `archipel.html` | — |
| Présentation | `la-ludotheque.html` | La ludothèque |
| Contact | `contact.html` | Contact |
| Mentions légales | `mentions-legales.html` | Mentions légales |

## Sur toutes les pages

**En-tête**
- Logo : Le Dé Rouge (son pictogramme est dans la page Composants de ta maquette)
- Navigation : Les jeux · La ludothèque · Contact · Mentions légales

**Pied de page**
- Le Dé Rouge
- Ludothèque associative
- 7 place des Halles, 25400 Audincourt
- mercredi 14 h – 19 h · vendredi 17 h – 22 h · samedi 10 h – 18 h
- Courriel : bonjour@lederouge.fr
- Téléphone : 03 53 01 00 33
- Liens : Les jeux · La ludothèque · Contact · Mentions légales
- © 2027 Le Dé Rouge — association loi 1901

## Accueil — `index.html`

**Accroche**
- Étiquette : Ludothèque associative
- Titre : Plus de 800 jeux. Une seule règle : jouer ensemble.
- Chapô : Empruntez des jeux comme on emprunte des livres, venez jouer sur place ou rejoignez nos soirées du vendredi. Les ludothécaires vous expliquent les règles.
- Bouton : Parcourir les jeux
- Photo : `medias/accroche.jpg` — des mains autour d’un jeu de société sur une table, lumière chaude.

**La liste**
- Titre : Les coups de cœur du moment
- Intro : Choisis par l’équipe, disponibles à l’emprunt. Le prêt dure trois semaines.
- Trois cartes :
  - **Lanterne**
    - Étiquette : Coopératif
    - Ligne 1 : 2 à 5 joueurs · dès 8 ans
    - Ligne 2 : 45 min
    - Photo : `medias/item-1-lanterne.jpg` — une partie à plusieurs autour d’une grande table
  - **Les Petits Bâtisseurs**
    - Étiquette : Famille
    - Ligne 1 : 2 à 4 joueurs · dès 6 ans
    - Ligne 2 : 30 min
    - Photo : `medias/item-3-les-petits-batisseurs.jpg` — des blocs de bois colorés
  - **Archipel**
    - Étiquette : Stratégie
    - Ligne 1 : 2 à 4 joueurs · dès 12 ans
    - Ligne 2 : 1 h 30
    - Photo : `medias/item-4-archipel.jpg` — une carte maritime parcourue de routes
- Bouton : Tous les jeux sélectionnés

**Emprunter, comment ça marche ?**
1. **Vous adhérez** — 20 € par an et par famille, quel que soit le nombre de jeux empruntés.
2. **Vous choisissez** — Trois jeux à la fois, pour trois semaines. On vous explique les règles avant de partir.
3. **Vous rapportez** — On vérifie ensemble qu’il ne manque aucune pièce. Ça arrive ; ce n’est pas grave.

**Témoignage**
- Citation : « On venait pour emprunter un jeu. Maintenant, on ne rate plus une soirée du vendredi. »
- Auteur : Mehdi et Clara, adhérents depuis 2024

**Appel final**
- Titre : Soirée jeux : tous les vendredis
- Texte : De 19 h à 22 h, la ludothèque ouvre ses tables à tous, adhérents ou non. Entrée libre ; on apporte un gâteau si on veut.
- Bouton : Réserver une table

## Les jeux — `jeux.html`

- Fil d’Ariane : Accueil  /  Les jeux
- Titre : Les jeux
- Intro : Plus de 800 jeux à emprunter : en voici une sélection. Le catalogue complet se consulte sur place.

**Les filtres** — légende : Filtrer les jeux
- Type ▾ : Tous · Ambiance · Coopératif · Famille · Stratégie
- Joueurs ▾ : Tous · 2 joueurs · 3 à 5 joueurs · 6 et plus
- Bouton : Filtrer

- Compteur : 6 jeux sélectionnés

**Les 6 cartes** (la maquette n’en montre que trois)
- **Lanterne**
  - Étiquette : Coopératif
  - Ligne 1 : 2 à 5 joueurs · dès 8 ans
  - Ligne 2 : 45 min
  - Photo : `medias/item-1-lanterne.jpg` — une partie à plusieurs autour d’une grande table
- **Mots en fuite**
  - Étiquette : Ambiance
  - Ligne 1 : 4 à 10 joueurs · dès 10 ans
  - Ligne 2 : 20 min
  - Photo : `medias/item-2-mots-en-fuite.jpg` — des cartes à jouer étalées, des rires
- **Les Petits Bâtisseurs**
  - Étiquette : Famille
  - Ligne 1 : 2 à 4 joueurs · dès 6 ans
  - Ligne 2 : 30 min
  - Photo : `medias/item-3-les-petits-batisseurs.jpg` — des blocs de bois colorés
- **Archipel**
  - Étiquette : Stratégie
  - Ligne 1 : 2 à 4 joueurs · dès 12 ans
  - Ligne 2 : 1 h 30
  - Photo : `medias/item-4-archipel.jpg` — une carte maritime parcourue de routes
- **Tchou-tchou**
  - Étiquette : Famille
  - Ligne 1 : 2 à 5 joueurs · dès 7 ans
  - Ligne 2 : 40 min
  - Photo : `medias/item-5-tchou-tchou.jpg` — des dés et des pions colorés
- **Duel**
  - Étiquette : Stratégie
  - Ligne 1 : 2 joueurs · dès 10 ans
  - Ligne 2 : 15 min
  - Photo : `medias/item-6-duel.jpg` — deux joueurs face à face, un jeu entre eux

## Fiche 1 — `lanterne.html`

- Fil d’Ariane : Accueil  /  Les jeux  /  Lanterne
- Étiquette : Coopératif
- Titre : Lanterne
- Chapô : Une nuit de tempête, un phare éteint : ensemble, vous devez rallumer la lanterne avant que les bateaux ne s’échouent. On gagne ou on perd tous ensemble.
- Photo : `medias/item-1-lanterne.jpg` — une partie à plusieurs autour d’une grande table
  - Légende : Une partie de Lanterne : autour de la table, personne ne joue contre personne.

**Infos pratiques**
- Joueurs : 2 à 5
- Âge : dès 8 ans
- Durée : 45 minutes
- Type : coopératif
- Disponibilité : 2 exemplaires, 1 disponible
- Bouton : Réserver ce jeu

**Pourquoi on l’aime**
- Personne ne reste sur le côté : chacun a un rôle
- Les règles s’expliquent en cinq minutes
- Trois niveaux de difficulté, pour rejouer longtemps
- Idéal pour jouer avec des enfants sans les laisser gagner

**Le conseil de la ludothécaire**

Commencez au niveau « brise légère » : la tempête arrive bien assez vite.

**En images**
- Photo : `medias/fiche-1-galerie-1.jpg` — une famille qui joue autour d’une table
- Photo : `medias/fiche-1-galerie-2.jpg` — des pions en bois en gros plan

**Un autre jeu ?**
- **Archipel**
  - Étiquette : Stratégie
  - Ligne 1 : 2 à 4 joueurs · dès 12 ans
  - Ligne 2 : 1 h 30
  - Photo : `medias/item-4-archipel.jpg` — une carte maritime parcourue de routes

## Fiche 2 — `archipel.html`

- Fil d’Ariane : Accueil  /  Les jeux  /  Archipel
- Étiquette : Stratégie
- Titre : Archipel
- Chapô : Explorer des îles, tracer des routes commerciales, négocier avec ses voisins : un jeu de stratégie long et riche, pour les soirées où l’on a le temps.
- Photo : `medias/item-4-archipel.jpg` — une carte maritime parcourue de routes
  - Légende : La carte d’Archipel : des îles, des routes, et des voisins à convaincre.

**Infos pratiques**
- Joueurs : 2 à 4
- Âge : dès 12 ans
- Durée : 1 h 30
- Type : stratégie
- Disponibilité : 1 exemplaire, disponible
- Bouton : Réserver ce jeu

**Pourquoi on l’aime**
- La carte change à chaque partie
- La négociation compte autant que le calcul
- Une variante à deux joueurs très réussie
- Un matériel magnifique, tout en bois

**Le conseil de la ludothécaire**

Pour une première partie, venez un vendredi soir : un bénévole vous l’explique en jouant.

**En images**
- Photo : `medias/fiche-2-galerie-1.jpg` — des joueurs concentrés autour d’un plateau
- Photo : `medias/fiche-2-galerie-2.jpg` — des cartes et des jetons en gros plan

**Un autre jeu ?**
- **Lanterne**
  - Étiquette : Coopératif
  - Ligne 1 : 2 à 5 joueurs · dès 8 ans
  - Ligne 2 : 45 min
  - Photo : `medias/item-1-lanterne.jpg` — une partie à plusieurs autour d’une grande table

## La ludothèque — `la-ludotheque.html`

- Fil d’Ariane : Accueil  /  La ludothèque
- Titre : La ludothèque
- Chapô : Ouverte en 2012, la ludothèque du Dé Rouge prête plus de 800 jeux à 350 familles adhérentes. Une association de 25 bénévoles et 2 ludothécaires.
- Vidéo : Une soirée jeux au Dé Rouge — 1 min 20, sous-titrée (à trouver sur Pexels, recherche : « friends playing board games »)

**Notre histoire**

Le Dé Rouge est né d’une soirée entre amis et d’un constat : un bon jeu coûte cher, et on y joue rarement plus de dix fois. Et si on les mettait en commun ?

Les cent premiers jeux venaient des greniers des fondateurs. Aujourd’hui, la ludothèque en achète une cinquantaine par an, accueille les écoles de la ville le mardi et organise un festival du jeu chaque printemps.

**Citation**
- « Le jeu, c’est la seule activité où l’on a le droit de perdre devant tout le monde, et d’en rire. »
- — Nadia Benmoussa, ludothécaire

**L’équipe**
- Nadia Benmoussa — Ludothécaire
- Thomas Girard — Ludothécaire
- Hélène Vuillemin — Présidente

**Nos partenaires** (des partenaires fictifs : leurs logos sont à dessiner)
- Centre social Les Tilleuls
- Éditions Petit Pion
- Boulangerie Le Fournil
- École des Acacias

## Contact — `contact.html`

- Fil d’Ariane : Accueil  /  Contact
- Titre : Contact
- Intro : Une question sur un jeu, une table à réserver, une animation pour votre école ? Écrivez-nous : nous répondons sous 48 heures.

**Le formulaire**
- Nom
- Courriel — aide : Pour vous répondre — jamais transmis.
- Téléphone (facultatif)
- Objet ▾ : Adhésion · Réserver un jeu · Réserver une table · Animation pour un groupe · Autre
- Message
- Case à cocher : J’accepte que mes données servent uniquement à traiter ma demande.
- Bouton : Envoyer le message

**Nous trouver**
- 7 place des Halles, 25400 Audincourt
- mercredi 14 h – 19 h · vendredi 17 h – 22 h · samedi 10 h – 18 h
- bonjour@lederouge.fr
- 03 53 01 00 33
- Plan d’accès : une image à fournir

## Mentions légales — `mentions-legales.html`

- Fil d’Ariane : Accueil  /  Mentions légales
- Titre : Mentions légales

**Éditeur du site**

Association Le Dé Rouge, loi 1901, 7 place des Halles, 25400 Audincourt. Directrice de la publication : Hélène Vuillemin.

**Hébergement**

[À compléter : l’hébergeur réel de votre site, son adresse.]

**Données personnelles**

Les données du formulaire de contact servent uniquement à répondre à votre demande. Elles ne sont ni cédées ni conservées au-delà d’un an. Vous pouvez demander leur suppression à bonjour@lederouge.fr.

**Crédits**

Site réalisé par Chloé Hraimi, étudiante en BUT MMI, dans le cadre d’une SAÉ (avec un client fictif). Photographies : [auteurs, Unsplash]. Vidéo : [auteur, Pexels]. Polices : [noms et licence]. Icônes : Lucide (licence ISC).
