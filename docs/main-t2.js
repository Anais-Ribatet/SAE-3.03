import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const THESE = "t2";                      // code de la thèse : doit correspondre aux id du HTML (chart-t2, filters-t2, table-t2)

const ANNEES = d3.range(2020, 2026);     // axe des abscisses : 2020 à 2025 (hiver 2020 = décembre 2019 + janvier + février 2020)

// Ordre = ordre de dessin. Les couleurs sont définies dans style.css.
const SAISONS = [
  { cle: "hiver", nom: "Hiver", mois: "déc., janv., févr.", couleur: "var(--s-hiver)" },
  { cle: "ete",   nom: "Été",   mois: "juin, juil., août",  couleur: "var(--s-ete)" },
];
const CLES = SAISONS.map(s => s.cle);

const format = {
  twh: v => v.toFixed(1).replace(".", ",") + " TWh",
  mwh: v => Math.round(v).toLocaleString("fr-FR") + " MWh",
};

// L'hiver d'une année N commence en décembre N-1 : on l'écrit "2019-2020" pour éviter toute confusion.
const periode = (cle, annee) => cle === "hiver" ? `${annee - 1}-${annee}` : `${annee}`;


// ─── Données ─────────────────────────────────────────────────────────────────

// Fichier propre : une ligne par saison { annee, saison, consommation_twh, consommation_moyenne_mwh, sdes_consommation }
const lignes = await d3.csv("./datas/clean/t2-data-saisons_2020_2025.csv", d3.autoType);

// Une ligne par année, une colonne par saison.
// Ex. { annee: 2021, hiver: 27.3, ete: 18.0, hiver_mwh: 6323, ete_mwh: 4066 }
const points = ANNEES.map(annee => {
  const point = { annee };
  for (const d of lignes.filter(l => l.annee === annee)) {
    point[d.saison] = d.consommation_twh;
    point[`${d.saison}_mwh`] = d.consommation_moyenne_mwh;
  }
  return point;
});


// ─── Dessin du line chart ────────────────────────────────────────────────────

const L = 800, H = 420;
const marge = { haut: 24, droite: 24, bas: 36, gauche: 56 };

// Échelle verticale fixe : part de 0, calée sur la valeur max des deux saisons, quel que soit le filtre,
// pour que les courbes restent comparables d'un filtre à l'autre.
const MAX_Y = d3.scaleLinear().domain([0, d3.max(points, d => d3.max(CLES, k => d[k]))]).nice().domain()[1];

// `actives` = liste des saisons à tracer. Le graphique est entièrement redessiné à chaque changement de filtre.
function dessiner(selecteur, actives) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  const x = d3.scalePoint().domain(ANNEES).range([marge.gauche + 30, L - marge.droite - 30]);
  const y = d3.scaleLinear().domain([0, MAX_Y]).range([H - marge.bas, marge.haut]);
  const bas = H - marge.bas;

  // Grille + axes
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickSize(-(L - marge.gauche - marge.droite)).tickFormat(""));
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${bas})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")).tickSizeOuter(0));
  svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).ticks(6).tickFormat(v => v.toString().replace(".", ",")).tickSizeOuter(0));
  svg.append("text").attr("class", "axis-title")
    .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
    .text("Consommation totale de la saison (TWh)");

  // Aucune saison sélectionnée
  if (!actives.length) {
    svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
      .attr("x", L / 2).attr("y", H / 2).text("Sélectionner une saison");
    return;
  }

  // Une courbe + des points par saison.
  for (const s of SAISONS.filter(s => actives.includes(s.cle))) {
    svg.append("path").attr("class", "area-line").attr("stroke", s.couleur)
      .attr("d", d3.line().x(d => x(d.annee)).y(d => y(d[s.cle])).curve(d3.curveMonotoneX)(points));
    svg.append("g").selectAll("circle").data(points).join("circle")
      .attr("class", "point").attr("fill", s.couleur)
      .attr("cx", d => x(d.annee)).attr("cy", d => y(d[s.cle])).attr("r", 4.5);
  }

  // Repère vertical + pop-up : une bande invisible par année (souris et clavier).
  const repere = svg.append("line").attr("class", "repere").attr("y1", marge.haut).attr("y2", bas).attr("hidden", "");
  const pas = x.step();
  const texte = d => `${d.annee} : ` + SAISONS.filter(s => actives.includes(s.cle))
    .map(s => `${s.nom.toLowerCase()} ${periode(s.cle, d.annee)} ${format.twh(d[s.cle])} (moyenne ${format.mwh(d[`${s.cle}_mwh`])})`).join(" · ");

  svg.append("g").selectAll("rect").data(points).join("rect")
    .attr("class", "bande")
    .attr("x", d => x(d.annee) - pas / 2)
    .attr("width", pas)
    .attr("y", marge.haut).attr("height", bas - marge.haut)
    .attr("tabindex", 0)
    .attr("aria-label", texte)
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      repere.attr("x1", x(d.annee)).attr("x2", x(d.annee)).attr("hidden", null);
      tooltip
        .text(texte(d))
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => { repere.attr("hidden", ""); tooltip.attr("hidden", ""); });
}


// ─── Filtres ─────────────────────────────────────────────────────────────────

const actives = new Set(CLES);   // au départ : les deux saisons

const conteneur = d3.select(`#filters-${THESE}`);

const boutonLesDeux = conteneur.append("button")
  .attr("type", "button")
  .attr("class", "filter filter--all")
  .text("Les deux saisons")
  .on("click", () => {
    if (actives.size === CLES.length) actives.clear();      // tout est sélectionné → on désélectionne tout
    else CLES.forEach(c => actives.add(c));                 // sinon → on sélectionne tout
    rafraichir();
  });

const boutons = conteneur.selectAll("button.filter--filiere").data(SAISONS).join("button")
  .attr("type", "button")
  .attr("class", "filter filter--filiere")
  .style("--c", d => d.couleur)
  .text(d => d.nom)
  .on("click", (event, d) => {
    if (actives.has(d.cle)) actives.delete(d.cle);
    else actives.add(d.cle);
    rafraichir();
  });

// "Les deux saisons" n'a pas d'état propre : il est actif quand l'hiver et l'été le sont.
function rafraichir() {
  const choisies = CLES.filter(c => actives.has(c));
  boutonLesDeux.attr("aria-pressed", choisies.length === CLES.length);
  boutons.attr("aria-pressed", d => actives.has(d.cle));
  dessiner(`#chart-${THESE}`, choisies);
}

rafraichir();


// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Consommation d'électricité en Nouvelle-Aquitaine par saison : total des relevés en TWh et moyenne en MWh (sources : éCO2mix, SDES)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Année", "Hiver (TWh)", "Été (TWh)", "Hiver (moyenne, MWh)", "Été (moyenne, MWh)"]).join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(points).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(d.annee);
  ligne.append("td").text(d.hiver.toFixed(1).replace(".", ","));
  ligne.append("td").text(d.ete.toFixed(1).replace(".", ","));
  ligne.append("td").text(Math.round(d.hiver_mwh).toLocaleString("fr-FR"));
  ligne.append("td").text(Math.round(d.ete_mwh).toLocaleString("fr-FR"));
});
