import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const MOIS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin",
  "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];

const TOTAL = "Énergie produite";   // total : sert uniquement au bouton "Toutes Filières", jamais empilé
const ANNEES = [2021, 2022, 2023];        // 2021 = barre pleine, 2022 = barre hachurée

// Ordre = ordre d'empilement (de bas en haut). Les couleurs sont définies dans style.css.
const FILIERES = [
  { nom: "Nucléaire",                          couleur: "var(--f-nucleaire)" },
  { nom: "Hydraulique",                        couleur: "var(--f-hydraulique)" },
  { nom: "Éolien",                             couleur: "var(--f-eolien)" },
  { nom: "Solaire",                            couleur: "var(--f-solaire)" },
  { nom: "Thermique fossile",                  couleur: "var(--f-fossile)" },
  { nom: "Thermique renouvelable et déchets",  couleur: "var(--f-renouvelable)" },
  { nom: "Autre",                              couleur: "var(--f-autre)" },
];
const NOMS = FILIERES.map(f => f.nom);

// Mode "Toutes Filières" : une seule barre (le total) par mois et par année, couleur unie par année.
const COULEURS_ANNEES = { 2021: "var(--a-2021)", 2022: "var(--a-2022)", 2023: "var(--a-2023)" };
const LIBELLE_TOTAL = "Total";
const couleur = d3.scaleOrdinal().domain(NOMS).range(FILIERES.map(f => f.couleur));

const format = v => v.toFixed(2).replace(".", ",");


// ─── Données ─────────────────────────────────────────────────────────────────

// Une ligne par (année, mois, filière) : { annee, mois (0-11), filiere, valeur (TWh) }
async function chargerProduction(url, annees) {
  const lignes = await d3.csv(url, d3.autoType);
  return lignes
    .filter(d => annees.includes(d.annee) && d.filiere !== TOTAL)
    .map(d => ({ annee: d.annee, mois: d.mois - 1, filiere: d.filiere, valeur: d.production_twh }));
}

// Format "long" -> "large" : une ligne par barre (année + mois), une colonne par filière.
// Ex. { annee: 2021, mois: 0, "Nucléaire": 4.83, "Éolien": 0.2, ... }  (24 objets au total)
function pivoter(lignes) {
  return d3.flatRollup(
    lignes,
    v => Object.fromEntries(v.map(d => [d.filiere, d.valeur])),
    d => d.annee,
    d => d.mois
  ).map(([annee, mois, valeurs]) => ({ annee, mois, ...valeurs }));
}


// ─── Dessin du barplot empilé ────────────────────────────────────────────────

const L = 800, H = 420;
const marge = { haut: 16, droite: 16, bas: 36, gauche: 56 };

// `actives` = liste des filières à empiler (dans l'ordre de FILIERES).
// Le graphique est entièrement redessiné à chaque changement de filtre.
function dessinerBarplot(selecteur, barres, actives, modeTotal = false) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  // Mode total : une barre par (mois, année) = somme de toutes les filières, couleur unie par année.
  // Sinon : empilement, une série par filière, chaque point = [y0, y1] pour une barre.
  const segments = modeTotal
    ? barres.map(d => ({
        filiere: LIBELLE_TOTAL,
        annee: d.annee,
        mois: d.mois,
        bas: 0,
        haut: d3.sum(NOMS, k => d[k] ?? 0),
        valeur: d3.sum(NOMS, k => d[k] ?? 0),
      }))
    : d3.stack().keys(actives).value((d, k) => d[k] ?? 0)(barres)
        .flatMap(s => s.map(d => ({
          filiere: s.key,
          annee: d.data.annee,
          mois: d.data.mois,
          bas: d[0],
          haut: d[1],
          valeur: d[1] - d[0],
        })));

  // Échelles : mois (groupes) > années (barres) ; l'axe Y part de 0 et s'adapte à la pile la plus haute.
  const x0 = d3.scaleBand().domain(d3.range(12)).range([marge.gauche, L - marge.droite]).paddingInner(0.2);
  const x1 = d3.scaleBand().domain(ANNEES).range([0, x0.bandwidth()]).padding(0.08);
  const y = d3.scaleLinear()
    .domain([0, d3.max(segments, d => d.haut) ?? 1]).nice()
    .range([H - marge.bas, marge.haut]);

  // Motif de hachures (superposé aux barres de 2022)
  svg.append("defs").append("pattern")
    .attr("id", "hachures").attr("width", 6).attr("height", 6)
    .attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)")
    .append("line").attr("class", "hachure-ligne").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6);

// Motif de points (superposé aux barres de 2023)
svg.append("defs").append("pattern")
  .attr("id", "points").attr("width", 6).attr("height", 6)
  .attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)")
  .append("circle").attr("class", "point")
  .attr("cx", 3).attr("cy", 3).attr("r", 1);


  // Grille + axes
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickSize(-(L - marge.gauche - marge.droite)).tickFormat(""));
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - marge.bas})`)
    .call(d3.axisBottom(x0).tickFormat(m => MOIS[m]).tickSizeOuter(0));
  svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).ticks(6).tickSizeOuter(0));
  svg.append("text").attr("class", "axis-title")
    .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
    .text("Production (TWh)");

  // Aucun filtre actif
  if (!segments.length) {
    svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
      .attr("x", L / 2).attr("y", H / 2).text("Sélectionner une filière");
    return;
  }

  // Segments empilés : un <rect> par (mois, année, filière).
  const posX = d => x0(d.mois) + x1(d.annee);
  const posY = d => y(d.haut);
  const hauteur = d => y(d.bas) - y(d.haut);

  svg.append("g").selectAll("rect").data(segments).join("rect")
    .attr("class", "bar")
    .attr("x", posX)
    .attr("y", posY)
    .attr("width", x1.bandwidth())
    .attr("height", hauteur)
    .attr("fill", d => modeTotal ? COULEURS_ANNEES[d.annee] : couleur(d.filiere))
    .attr("tabindex", 0)
    .attr("aria-label", d => `${MOIS[d.mois]} ${d.annee}, ${d.filiere} : ${format(d.valeur)} TWh`)
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      tooltip
        .text(`${MOIS[d.mois]} ${d.annee} · ${d.filiere} : ${format(d.valeur)} TWh`)
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => tooltip.attr("hidden", ""));

  // Motifs (hachures 2022, points 2023) : seulement en mode filières, la couleur désigne alors la filière.
  if (modeTotal) return;

  // Hachures par-dessus les segments de 2022 (ne bloquent pas la souris)
  svg.append("g").attr("pointer-events", "none")
    .selectAll("rect").data(segments.filter(d => d.annee === ANNEES[1])).join("rect")
    .attr("x", posX)
    .attr("y", posY)
    .attr("width", x1.bandwidth())
    .attr("height", hauteur)
    .attr("fill", "url(#hachures)");

  // Points par-dessus les segments de 2023
  svg.append("g").attr("pointer-events", "none")
    .selectAll("rect").data(segments.filter(d => d.annee === ANNEES[2])).join("rect")
    .attr("x", posX)
    .attr("y", posY)
    .attr("width", x1.bandwidth())
    .attr("height", hauteur)
    .attr("fill", "url(#points)");

}


// ─── Filtres ─────────────────────────────────────────────────────────────────

const donnees = await chargerProduction("../datas/clean/t4-data-production_2021_2022.csv", ANNEES);
const barres = pivoter(donnees);

const actives = new Set(NOMS);   // au départ : tout est sélectionné

const conteneur = d3.select("#filters");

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
  const modeTotal = choisies.length === NOMS.length;
  majLegende(modeTotal);
  dessinerBarplot("#chart", barres, choisies, modeTotal);
}

// Légende des années : motifs en mode filières, couleurs unies en mode total
function majLegende(modeTotal) {
  const legende = document.getElementById("legend");
  legende.classList.toggle("legend--total", modeTotal);
  legende.innerHTML = modeTotal
    ? ANNEES.map((a, i) => `<span class="legend__an legend__an--${"abc"[i]}">${a}</span>`).join("")
    : `<span class="legend__an legend__an--a">${ANNEES[0]} (plein)</span>` +
      `<span class="legend__an legend__an--b">${ANNEES[1]} (hachuré)</span>` +
      `<span class="legend__an legend__an--c">${ANNEES[2]} (pointillé)</span>`;
}

rafraichir();