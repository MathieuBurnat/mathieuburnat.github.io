/* ============================================================
   SCRIPT.JS : les interactions de la page
   1. L'année automatique   2. Copier l'email   3. Le mode inspection
   ============================================================ */


/* ---------- 1. L'ANNÉE AUTOMATIQUE ---------- */

const annee = document.querySelector("#annee"); // Cherche l'élément qui a id="annee"
annee.textContent = new Date().getFullYear(); // Y écrit l'année actuelle


/* ---------- 2. COPIER L'EMAIL ---------- */

const boutonCopier = document.querySelector("#copier"); // Le bouton "Copier"
const email = document.querySelector("#email"); // Le lien qui contient l'adresse

boutonCopier.addEventListener("click", async () => { // Au clic, exécute ce code
  try { // Essaie de faire ceci...
    await navigator.clipboard.writeText(email.textContent); // Copie l'adresse et attend que ce soit fini
    boutonCopier.textContent = "Copié"; // Confirme que c'est fait
  } catch { // ...et si le navigateur refuse :
    boutonCopier.textContent = "Copie impossible"; // Prévient la personne
  } // Fin du try / catch
  setTimeout(() => { // Programme une action pour plus tard
    boutonCopier.textContent = "Copier"; // Remet le texte d'origine
  }, 2000); // Après 2000 millisecondes, soit 2 secondes
}); // Fin du clic sur "Copier"


/* ---------- 3. LE MODE INSPECTION : montre quelle balise HTML se cache sous la souris ---------- */

const explications = { // Un objet : chaque balise est associée à son explication
  SECTION: "une partie de la page", // Balise <section>
  DIV: "une boîte neutre, pour regrouper", // Balise <div>
  H1: "le titre principal, un seul par page", // Balise <h1>
  H2: "un titre de section", // Balise <h2>
  H3: "un sous-titre", // Balise <h3>
  P: "un paragraphe", // Balise <p>
  IMG: "une image", // Balise <img>
  PICTURE: "une image avec plusieurs versions", // Balise <picture>
  ARTICLE: "un contenu complet à lui seul", // Balise <article>
  UL: "une liste", // Balise <ul>
  LI: "un élément de liste", // Balise <li>
  DL: "une liste de termes et de définitions", // Balise <dl>
  DT: "un terme", // Balise <dt>
  DD: "la définition du terme", // Balise <dd>
  A: "un lien", // Balise <a>
  BUTTON: "un bouton", // Balise <button>
  BR: "un retour à la ligne", // Balise <br>
}; // Fin de l'objet

const boutonInspecter = document.querySelector("#inspecter"); // Le bouton du menu
const inspecteur = document.querySelector("#inspecteur"); // La barre en bas de l'écran
const contenu = document.querySelector("main"); // Le contenu principal
let cible = null; // L'élément montré en ce moment (aucun au départ)

function oublierCible() { // Une fonction : du code réutilisable
  if (cible) cible.classList.remove("cible"); // S'il y a une cible, retire sa classe CSS
  cible = null; // Il n'y a plus de cible
} // Fin de la fonction

boutonInspecter.addEventListener("click", () => { // Au clic sur "Inspecter"
  const actif = document.body.classList.toggle("inspection"); // Ajoute ou retire la classe ; "actif" vaut true ou false
  boutonInspecter.setAttribute("aria-pressed", actif); // Indique l'état du bouton (aussi aux lecteurs d'écran)
  inspecteur.hidden = !actif; // Montre la barre si actif, la cache sinon ("!" veut dire "pas")
  inspecteur.textContent = "Survole ou touche un élément de la page."; // Le message de départ
  oublierCible(); // Repart de zéro
}); // Fin du clic sur "Inspecter"

contenu.addEventListener("pointerover", (evenement) => { // Quand la souris ou le doigt arrive sur un élément
  if (!document.body.classList.contains("inspection")) return; // Mode inactif : on s'arrête là
  if (evenement.target === contenu) return; // On ignore <main> lui-même
  oublierCible(); // Retire l'ancienne cible
  cible = evenement.target; // Mémorise le nouvel élément
  const classes = cible.className; // Lit ses classes CSS, avant d'ajouter la nôtre
  cible.classList.add("cible"); // Ajoute la classe qui dessine le contour
  const balise = cible.tagName.toLowerCase(); // Le nom de la balise, en minuscules
  const attribut = classes ? ` class="${classes}"` : ""; // S'il y a des classes on les affiche, sinon rien
  const explication = explications[cible.tagName] || "un élément HTML"; // L'explication, ou un texte par défaut
  inspecteur.textContent = `<${balise}${attribut}> : ${explication}`; // Écrit le résultat dans la barre
}); // Fin du survol

contenu.addEventListener("click", (evenement) => { // Quand on clique dans le contenu
  const inspection = document.body.classList.contains("inspection"); // Vérifie si le mode est actif
  if (inspection && evenement.target.closest("a")) evenement.preventDefault(); // Si oui, bloque les liens pour pouvoir les inspecter
}); // Fin du clic


/* ---------- BONUS : un message caché pour les curieux (touche F12, onglet Console) ---------- */

console.log("Bravo, tu as trouvé la console. C'est ici que JavaScript te parle."); // Écrit un message dans la console
