# Wordle

Projet Wordle en TypeScript avec Vitest.

## Prérequis

- Node.js
- npm

## Installation

Installer les dépendances :

```bash
npm install
```

## Lancer les tests

Exécuter la suite de tests :

```bash
npm test
```

Lancer les tests en mode watch :

```bash
npm run test:watch
```

## Lancer l'application

Démarrer la CLI :

```bash
npm start
```

Par défaut, la CLI utilise le dictionnaire français.

Version sans emojis, avec le feedback en texte :

```bash
npm run start:plain
```

Ou directement :

```bash
npm start -- --plain-text
```

Utiliser le dictionnaire anglais :

```bash
npm run start:english
```

Utiliser le dictionnaire anglais avec le feedback en texte :

```bash
npm run start:english:plain
```

Les options peuvent aussi être passées directement :

```bash
npm start -- --english
npm start -- --english --plain-text
```

## Règles du jeu

Le système choisit un mot secret de 5 lettres.

Le joueur a 6 tentatives pour trouver ce mot.

Après chaque tentative, chaque lettre reçoit un feedback :

- `CORRECT` : la lettre est au bon endroit
- `MISPLACED` : la lettre existe dans le mot secret mais pas à cette position
- `ABSENT` : la lettre n'existe pas dans le mot secret ou son occurrence a déjà été consommée

Les lettres multiples sont gérées : si une lettre est proposée plus de fois qu'elle n'apparaît dans le mot secret, les occurrences en trop sont marquées `ABSENT`.

## Structure du projet

```txt
src/
  dictionaries/
    en.ts
    fr.ts
  domain/
    Game.ts
    types.ts
    errors.ts
  infra/
    InMemoryDictionary.ts
  cli.ts

tests/
  game.test.ts
  createWord.test.ts
  inMemoryDictionary.test.ts
```

## Architecture

Le domaine contient les règles du jeu Wordle.

`Game` ne dépend pas de la CLI ni d'un stockage concret des mots. Il utilise une interface `Dictionary`.

`InMemoryDictionary` est une implémentation en mémoire de ce dictionnaire.

La CLI initialise le dictionnaire, crée une partie, lit les mots saisis par le joueur et affiche le feedback.
