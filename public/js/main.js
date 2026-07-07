/*
  ÉTAPE 3 : LE JAVASCRIPT — LE COMPORTEMENT

  Le JavaScript rend la page INTERACTIVE : il réagit aux actions de
  l'utilisateur (clics, saisie...) et peut modifier le HTML après coup
  (on appelle cette représentation en mémoire le "DOM" — Document Object
  Model).

  Ce fichier fait deux choses, dans l'ordre :
    1. Sélectionner les éléments du DOM dont on a besoin.
    2. Écouter des événements et réagir en modifiant la page.
*/

// -----------------------------------------------------------------------
// 1. SÉLECTION DES ÉLÉMENTS
// document.getElementById récupère l'élément qui a l'attribut id="...".
// On le fait une seule fois au chargement et on garde une référence dans
// une variable, plutôt que de re-chercher l'élément à chaque fois.
// -----------------------------------------------------------------------
const form = document.getElementById("greeting-form");
const nameInput = document.getElementById("name-input");
const output = document.getElementById("greeting-output");

// -----------------------------------------------------------------------
// 2. ÉCOUTE D'ÉVÉNEMENTS
// addEventListener(type, fonction) : "quand cet événement se produit,
// exécute cette fonction". Ici, "submit" se déclenche quand on valide
// le formulaire (clic sur le bouton, ou touche Entrée).
// -----------------------------------------------------------------------
form.addEventListener("submit", async (event) => {
  // Par défaut, soumettre un <form> recharge la page (comportement
  // historique du HTML). On ne veut pas ça : on veut rester sur place
  // et mettre à jour la page nous-mêmes en JS.
  event.preventDefault();

  const name = nameInput.value.trim();
  if (!name) return; // rien à faire si le champ est vide

  // Affiche un message immédiat, avant même la réponse du serveur.
  output.textContent = "Chargement...";

  try {
    // -------------------------------------------------------------
    // ÉTAPE 4 (aperçu) : COMMUNICATION AVEC LE SERVEUR
    // fetch() envoie une requête HTTP. Ici on appelle notre propre
    // serveur Node (server/server.js) sur la route /api/greeting.
    // C'est le pont entre le "front" (ce fichier, dans le navigateur)
    // et le "back" (le serveur, qui tourne ailleurs).
    // -------------------------------------------------------------
    const response = await fetch(`/api/greeting?name=${encodeURIComponent(name)}`);

    if (!response.ok) {
      throw new Error(`Le serveur a répondu avec le statut ${response.status}`);
    }

    // Le serveur répond en JSON ; on le convertit en objet JavaScript.
    const data = await response.json();

    // On met à jour le DOM avec la réponse du serveur.
    output.textContent = data.message;
  } catch (error) {
    // Si le serveur ne tourne pas, ou qu'une erreur réseau survient,
    // on l'affiche plutôt que de laisser la page silencieuse.
    output.textContent = "Erreur : impossible de contacter le serveur.";
    console.error(error);
  }
});
