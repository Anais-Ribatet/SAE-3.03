// ─── Routeur : accueil ⇄ thèses ──────────────────────────────────────────────
// Principe : l'adresse (la partie après le #) dit quelle "vue" afficher.
//   index.html            → accueil (titre + sommaire)
//   index.html#these-t4   → seulement l'article id="these-t4" (+ IAgraphie)
// Le routeur ne connaît aucune thèse en particulier : il cherche tous les <article class="these">.
// Ajouter une thèse au HTML suffit, rien à modifier ici.

const theses = [...document.querySelectorAll("article.these")];
const iagraphie = document.querySelector("#ia");
const liens = [...document.querySelectorAll(".sommaire a")];
const tooltip = document.querySelector("#tooltip");
const titreAccueil = document.title;

function afficher(deplacerFocus) {
  const id = location.hash.slice(1);
  const cible = theses.find(a => a.id === id);   // undefined si "#accueil", vide ou inconnu → accueil

  // 1. Quelle vue ? Le CSS s'appuie sur cet attribut pour transformer le sommaire en barre de navigation.
  document.body.dataset.vue = cible ? "these" : "accueil";

  // 2. On montre uniquement la thèse demandée (et l'IAgraphie, qui clôt le récit).
  theses.forEach(a => { a.hidden = a !== cible; });
  iagraphie.hidden = !cible;

  // 3. Lien actif dans la navigation.
  liens.forEach(l => {
    if (l.getAttribute("href") === `#${id}` && cible) l.setAttribute("aria-current", "page");
    else l.removeAttribute("aria-current");
  });

  // 4. Titre de l'onglet, pop-up de survol éventuellement resté ouvert, retour en haut de page.
  const titre = cible ? cible.querySelector("h2") : document.querySelector("h1");
  document.title = cible ? `${titre.textContent} – ${titreAccueil}` : titreAccueil;
  tooltip.hidden = true;
  window.scrollTo(0, 0);

  // 5. Accessibilité : après un changement de vue, le lecteur d'écran / le clavier repart du titre de la nouvelle vue.
  //    (Pas au tout premier chargement : on ne vole pas le focus.)
  if (deplacerFocus) {
    titre.setAttribute("tabindex", "-1");
    titre.focus();
  }
}

window.addEventListener("hashchange", () => afficher(true));
afficher(false);
