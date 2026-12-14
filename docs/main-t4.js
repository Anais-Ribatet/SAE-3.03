import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const THESE = "t4";                      // code de la thèse : doit correspondre aux id du HTML (chart-t4, filters-t4, table-t4)

const TOTAL = "Énergie produite";        // total : sert uniquement au bouton "Toutes Filières", jamais empilé
const ANNEES = d3.range(2018, 2026);     // axe des abscisses : 2018 à 2025

// Ordre = ordre d'empilement (de bas en haut). Les couleurs sont définies dans style.css.
const FILIERES = [
  { nom: "Nucléaire",                          couleur: "var(--f-nucleaire)" },
  { nom: "Hydraulique",                        couleur: "var(--f-hydraulique)" },
  { nom: "Éolien",                             couleur: "var(--f-eolien)" },
  { nom: "Solaire",                            couleur: "var(--f-solaire)" },
  { nom: "Thermique fossile",                  couleur: "var(--f-fossile)" },
  { nom: "Thermique renouvelable et déchets",  couleur: "var(--f-renouvelable)" },
];
const NOMS = FILIERES.map(f => f.nom);

// Mode "Toutes Filières" : une seule barre (le total) par année, couleur unie.
const COULEUR_TOTAL = "var(--total)";
const LIBELLE_TOTAL = "Total";
const couleur = d3.scaleOrdinal().domain(NOMS).range(FILIERES.map(f => f.couleur));

const format = v => v.toFixed(1).replace(".", ",");


// ─── Données ─────────────────────────────────────────────────────────────────

// Une ligne par (année, filière) : { annee, filiere, valeur (TWh sur l'année) }
async function chargerProduction(url, annees) {
  const lignes = await d3.csv(url, d3.autoType);
  return lignes
    .filter(d => annees.includes(d.annee) && d.filiere !== TOTAL)
    .map(d => ({ annee: d.annee, filiere: d.filiere, valeur: d.production_twh }));
}

// Format "long" -> "large" : une ligne par barre (année), une colonne par filière.
// Ex. { annee: 2021, "Nucléaire": 36.7, "Éolien": 2.8, ... }  (8 objets au total)
function pivoter(lignes) {
  return d3.flatRollup(
    lignes,
    v => Object.fromEntries(v.map(d => [d.filiere, d.valeur])),
    d => d.annee
  ).map(([annee, valeurs]) => ({ annee, ...valeurs }))
   .sort((a, b) => a.annee - b.annee);
}


// ─── Dessin du barplot empilé ────────────────────────────────────────────────

const L = 800, H = 420;

// Échelle verticale fixe : maximum du total (toutes filières) sur 2018-2025, arrondi.
let MAX_Y = 1;
const marge = { haut: 24, droite: 16, bas: 36, gauche: 56 };

// `actives` = liste des filières à empiler (dans l'ordre de FILIERES).
// Le graphique est entièrement redessiné à chaque changement de filtre.
function dessinerBarplot(selecteur, barres, actives, modeTotal = false) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  // Mode total : une barre par année = somme de toutes les filières, couleur unie.
  // Sinon : empilement, une série par filière, chaque point = [y0, y1] pour une barre.
  const segments = modeTotal
    ? barres.map(d => {
        const total = d3.sum(NOMS, k => d[k] ?? 0);
        return { filiere: LIBELLE_TOTAL, annee: d.annee, bas: 0, haut: total, valeur: total };
      })
    : d3.stack().keys(actives).value((d, k) => d[k] ?? 0)(barres)
        .flatMap(s => s.map(d => ({
          filiere: s.key,
          annee: d.data.annee,
          bas: d[0],
          haut: d[1],
          valeur: d[1] - d[0],
        })));

  // Échelles : une barre par année ; l'axe Y part de 0 et reste FIXE (calé sur l'année au total le plus haut), quel que soit le filtre : les hauteurs restent comparables d'un filtre à l'autre.
  const x = d3.scaleBand().domain(ANNEES).range([marge.gauche, L - marge.droite]).padding(0.25);
  const y = d3.scaleLinear().domain([0, MAX_Y]).range([H - marge.bas, marge.haut]);

  // Grille + axes
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickSize(-(L - marge.gauche - marge.droite)).tickFormat(""));
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - marge.bas})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")).tickSizeOuter(0));
  svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).ticks(6).tickSizeOuter(0));
  svg.append("text").attr("class", "axis-title")
    .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
    .text("Production annuelle (TWh)");

  // Aucun filtre actif
  if (!segments.length) {
    svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
      .attr("x", L / 2).attr("y", H / 2).text("Sélectionner une filière");
    return;
  }

  // Segments empilés : un <rect> par (année, filière).
  svg.append("g").selectAll("rect").data(segments).join("rect")
    .attr("class", "bar")
    .attr("x", d => x(d.annee))
    .attr("y", d => y(d.haut))
    .attr("width", x.bandwidth())
    .attr("height", d => y(d.bas) - y(d.haut))
    .attr("fill", d => modeTotal ? COULEUR_TOTAL : couleur(d.filiere))
    .attr("tabindex", 0)
    .attr("aria-label", d => `${d.annee}, ${d.filiere} : ${format(d.valeur)} TWh`)
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      tooltip
        .text(`${d.annee} · ${d.filiere} : ${format(d.valeur)} TWh`)
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => tooltip.attr("hidden", ""));

  // Valeur totale au-dessus de chaque barre (somme des filières affichées).
  const totaux = d3.rollups(segments, v => d3.max(v, d => d.haut), d => d.annee);
  svg.append("g").attr("pointer-events", "none")
    .selectAll("text").data(totaux).join("text")
    .attr("class", "bar-label")
    .attr("x", ([annee]) => x(annee) + x.bandwidth() / 2)
    .attr("y", ([, haut]) => y(haut) - 6)
    .attr("text-anchor", "middle")
    .text(([, haut]) => format(haut));
}


// ─── Filtres ─────────────────────────────────────────────────────────────────

const donnees = await chargerProduction("../docs/datas/clean/t4-data-production_2018_2025.csv", ANNEES);
const barres = pivoter(donnees);
MAX_Y = d3.scaleLinear().domain([0, d3.max(barres, d => d3.sum(NOMS, k => d[k] ?? 0))]).nice().domain()[1];

const actives = new Set(NOMS);   // au départ : tout est sélectionné

const conteneur = d3.select(`#filters-${THESE}`);

const boutonToutes = conteneur.append("button")
  .attr("type", "button")
  .attr("class", "filter filter--all")
  .text("Toutes Filières")
  .on("click", () => {
    if (actives.size === NOMS.length) actives.clear();      // tout est sélectionné → on désélectionne tout
    else NOMS.forEach(n => actives.add(n));                 // sinon → on sélectionne tout
    rafraichir();
  });

const boutons = conteneur.selectAll("button.filter--filiere").data(FILIERES).join("button")
  .attr("type", "button")
  .attr("class", "filter filter--filiere")
  .style("--c", d => d.couleur)
  .text(d => d.nom)
  .on("click", (event, d) => {
    if (actives.has(d.nom)) actives.delete(d.nom);
    else actives.add(d.nom);
    rafraichir();
  });

// "Toutes Filières" n'a pas d'état propre : il est actif quand les 7 filières le sont.
function rafraichir() {
  const choisies = NOMS.filter(n => actives.has(n));
  boutonToutes.attr("aria-pressed", choisies.length === NOMS.length);
  boutons.attr("aria-pressed", d => actives.has(d.nom));
  dessinerBarplot(`#chart-${THESE}`, barres, choisies, choisies.length === NOMS.length);
}

rafraichir();

// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Production annuelle d'électricité par filière, en TWh (source : RTE)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Année", ...NOMS, "Total"]).join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(barres).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(d.annee);
  [...NOMS.map(n => d[n] ?? 0), d3.sum(NOMS, n => d[n] ?? 0)]
    .forEach(v => ligne.append("td").text(format(v)));
});