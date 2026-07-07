/*
  ÉTAPE 4 : LE SERVEUR NODE.JS — LE BACKEND

  Jusqu'ici, tout se passait dans le navigateur (HTML/CSS/JS = le "front-end").
  Un serveur, c'est un programme qui tourne EN CONTINU sur une machine et qui
  répond à des requêtes HTTP envoyées par des clients (un navigateur, une
  autre appli, curl...).

  On utilise Express, une bibliothèque qui simplifie l'écriture d'un serveur
  HTTP en Node.js (sans Express, il faudrait gérer le protocole HTTP "à la
  main", ce qui est instructif une fois mais pénible au quotidien).

  Ce serveur fait deux choses :
    1. Servir les fichiers statiques (index.html, style.css, main.js) —
       c'est ce qui remplace un simple "double-clic sur index.html".
    2. Exposer une API (/api/greeting) que notre JavaScript front-end
       (public/js/main.js) appelle via fetch().
*/

import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Astuce Node.js : __dirname n'existe pas nativement en modules ES
// (le "type": "module" du package.json). On le recalcule à partir de
// l'URL du fichier courant.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// process.env.PORT permet de choisir le port depuis l'extérieur (utile en
// hébergement, ou quand le port 3000 est déjà pris sur ta machine) ; sinon
// on retombe sur 3000 par défaut.
const PORT = process.env.PORT || 3000;

// -------------------------------------------------------------------
// 1. FICHIERS STATIQUES
// express.static sert directement le contenu d'un dossier : une requête
// vers "/style.css" ira chercher "public/css/style.css" (voir index.html
// qui référence "css/style.css"), sans qu'on écrive une route pour
// chaque fichier.
// -------------------------------------------------------------------
const publicDir = path.join(__dirname, "..", "public");
app.use(express.static(publicDir));

// -------------------------------------------------------------------
// 2. UNE ROUTE D'API
// Une "route" associe une méthode HTTP + un chemin à une fonction.
// Ici : GET /api/greeting → la fonction ci-dessous.
//
// req (request)  : contient tout ce que le client a envoyé (ici, le
//                  paramètre "name" dans l'URL, ex: ?name=Ada).
// res (response) : ce qu'on utilise pour répondre au client.
// -------------------------------------------------------------------
app.get("/api/greeting", (req, res) => {
  const name = req.query.name || "inconnu·e";

  // res.json() : convertit l'objet JavaScript en JSON et l'envoie,
  // avec l'en-tête HTTP Content-Type: application/json.
  res.json({
    message: `Bonjour, ${name} ! Ce message vient du serveur Node.`,
  });
});

// -------------------------------------------------------------------
// 3. DÉMARRAGE DU SERVEUR
// app.listen ouvre un port réseau et attend des connexions. Le
// callback s'exécute une fois que le serveur est prêt.
// -------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Serveur démarré : http://localhost:${PORT}`);
});
