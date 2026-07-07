# Guide pas-à-pas

Ce guide t'accompagne dans la lecture (et la modification) du projet, dans
l'ordre où un site web se construit réellement : structure → apparence →
comportement → serveur.

Ouvre les fichiers cités dans un éditeur en même temps que tu lis leurs
commentaires : ils font partie du cours.

## Étape 1 — Structure HTML

**Fichier : `public/index.html`**

1. Ouvre `public/index.html` sans lancer aucun serveur, directement en
   double-cliquant dessus (ou clic droit → "ouvrir avec un navigateur"). Ça
   fonctionne déjà : le HTML seul est déjà une page valide.
2. Repère les balises sémantiques : `<header>`, `<nav>`, `<main>`,
   `<section>`, `<footer>`. Demande-toi pourquoi chacune est là plutôt qu'un
   simple `<div>` partout.
3. **Exercice :** ajoute une nouvelle `<section>` (par exemple "Mes
   projets") avec un titre et un paragraphe. Vérifie qu'elle s'affiche.

À ce stade, la page est fonctionnelle mais moche : c'est normal, l'étape 1
ne concerne que le contenu.

## Étape 2 — Apparence CSS

**Fichier : `public/css/style.css`**

1. Recharge `index.html` dans le navigateur : la page a maintenant des
   couleurs, un espacement, une mise en page en colonne pour le contenu.
2. Repère les variables CSS en haut du fichier (`:root { --couleur-... }`).
   **Exercice :** change `--couleur-primaire` par une autre couleur (ex:
   `#8b2b6c`) et observe ce qui change dans toute la page.
3. Repère le `display: flex` dans `.site-header nav ul` : c'est ce qui
   aligne les liens de navigation horizontalement.
4. Réduis la largeur de ta fenêtre de navigateur (ou ouvre les outils de
   développement en mode "responsive") : à moins de 600px de large, la
   navigation passe en colonne. C'est la media query en bas du fichier.

## Étape 3 — Interactivité JavaScript

**Fichier : `public/js/main.js`**

1. Ouvre les outils de développement du navigateur (F12), onglet
   "Console".
2. Remplis le champ "prénom" en bas de la page et clique sur "Envoyer".
   Pour l'instant, sans serveur qui tourne, tu devrais voir un message
   d'erreur ("impossible de contacter le serveur") — c'est attendu et
   volontaire, ça t'amène à l'étape 4.
3. Repère `event.preventDefault()` : sans cette ligne, soumettre le
   formulaire rechargerait toute la page (comportement HTML par défaut).
4. **Exercice :** ajoute un `console.log(name)` juste après avoir récupéré
   `name`, et regarde-le apparaître dans la console à chaque soumission.

## Étape 4 — Le serveur Node.js

**Fichier : `server/server.js`**

1. Installe les dépendances puis démarre le serveur :

   ```bash
   npm install
   npm run dev
   ```

2. Ouvre [http://localhost:3000](http://localhost:3000) (et non plus le
   fichier directement) : maintenant la page est servie PAR le serveur.
3. Remplis à nouveau le formulaire : cette fois, le message vient du
   serveur (regarde `server.js`, route `/api/greeting`).
4. Ouvre l'onglet "Réseau" (Network) des outils de développement, soumets
   le formulaire, et clique sur la requête `greeting` : tu verras la
   requête HTTP réelle (URL, statut, réponse JSON).
5. **Exercice :** ajoute une deuxième route dans `server.js`, par exemple
   `GET /api/heure` qui répond avec l'heure actuelle du serveur
   (`new Date().toLocaleTimeString("fr-FR")`), puis appelle-la depuis
   `main.js` ou directement dans l'URL du navigateur.

## Pour aller plus loin

Une fois les quatre étapes comprises, pistes naturelles :

- Persister les données (fichier JSON, puis une vraie base de données).
- Ajouter une route `POST` qui reçoit des données du client (`req.body`,
  nécessite `express.json()`).
- Découper `index.html` en plusieurs pages reliées par des liens.
- Introduire un outil de build (Vite) une fois qu'on comprend ce qu'il
  automatise.
