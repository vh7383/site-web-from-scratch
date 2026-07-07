# Site web from scratch — dépôt pédagogique

Un dépôt d'apprentissage pour construire un site web **de zéro**, sans framework,
en comprenant chaque brique : HTML, CSS, JavaScript côté navigateur, puis un petit
serveur Node.js pour découvrir le backend et la communication front/back.

Chaque fichier est **abondamment commenté** : les commentaires expliquent le
*pourquoi*, pas juste le *quoi*. Le but n'est pas de copier-coller, mais de lire,
modifier, casser, et recommencer.

## Prérequis

- [Node.js](https://nodejs.org/) (version 18 ou plus récente) — pour lancer le serveur
- Un navigateur web
- Un éditeur de code (VS Code par exemple)

Vérifie que Node est installé :

```bash
node --version
```

## Installation

```bash
npm install
npm run dev
```

Puis ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

## Comment suivre ce dépôt

Le parcours pédagogique est décrit étape par étape dans [ETAPES.md](./ETAPES.md).
Suis-le dans l'ordre : chaque étape s'appuie sur la précédente et t'indique quel
fichier ouvrir et quoi y observer ou modifier.

## Structure du projet

```
site-web-from-scratch/
├── public/              # Tout ce qui est envoyé au navigateur
│   ├── index.html       # La page HTML (la structure)
│   ├── css/
│   │   └── style.css    # Les styles (l'apparence)
│   ├── js/
│   │   └── main.js      # Le comportement (l'interactivité)
│   └── img/              # Images (vide au départ)
├── server/
│   └── server.js        # Le serveur Node.js (le backend)
├── package.json          # Dépendances et scripts du projet
└── ETAPES.md              # Le guide pas-à-pas
```

## Philosophie

- **Rien n'est magique.** Pas de framework, pas de build tool complexe : tu vois
  exactement ce qui se passe.
- **Le code est le cours.** Les explications sont dans les commentaires, au plus
  près du code qu'elles expliquent.
- **On construit dans l'ordre.** HTML d'abord (le contenu existe), puis CSS
  (il devient présentable), puis JS (il devient interactif), puis le serveur
  (il peut parler à un backend).
