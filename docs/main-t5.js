import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const THESE = "t5";                      // code de la thèse : doit correspondre aux id du HTML (chart-t5, filters-t5, table-t5)

const ANNEES = d3.range(2015, 2026);     // axe des abscisses (vue annuelle) : 2015 à 2025
const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const TOUTES = "toutes";                 // valeur du filtre "toutes les années"

const PAS_PANNEAUX = 10000;              // graduation de l'échelle des panneaux (décision du 2026-12-09)

// Ordre = ordre de dessin (la première série est au fond). Les couleurs sont définies dans style.css.
const SERIES = [
  { cle: "panneaux",   nom: "Panneaux installés", unite: "panneaux", couleur: "var(--s-panneaux)",   axe: "gauche" },
  { cle: "production", nom: "Production solaire", unite: "TWh",      couleur: "var(--s-production)", axe: "droite" },
];

const format = {
  production: v => v.toFixed(2).replace(".", ",") + " TWh",
  panneaux:   v => Math.round(v).toLocaleString("fr-FR") + " panneaux",
};


// ─── Données ─────────────────────────────────────────────────────────────────

// Fichier propre : une ligne par mois { annee, mois, production_twh, panneaux_installes, parc_solaire_gw }
const lignes = await d3.csv("../docs/datas/clean/t5-data-solaire_2015_2025.csv", d3.autoType);

// Vue annuelle : production = somme des 12 mois ; panneaux et parc = valeur de décembre.
const annuel = ANNEES.map(annee => {
  const mois = lignes.filter(d => d.annee === annee);
  const decembre = mois.find(d => d.mois === 12);
  return {
    etiquette: annee,
    production: d3.sum(mois, d => d.production_twh),
    panneaux: decembre.panneaux_installes,
    parc: decembre.parc_solaire_gw,
  };
});

// Vue mensuelle d'une année : 12 points.
function mensuel(annee) {
  return lignes.filter(d => d.annee === annee).map(d => ({
    etiquette: MOIS[d.mois - 1],
    production: d.production_twh,
    panneaux: d.panneaux_installes,
    parc: d.parc_solaire_gw,
  }));
}


// ─── Dessin du graphique en aires superposées ────────────────────────────────

// Les deux séries n'ont pas la même unité : on ne les additionne pas, on superpose deux aires,
// chacune lue sur son propre axe (panneaux à gauche, TWh à droite), les deux partant de 0.
const L = 800, H = 420;
const marge = { haut: 24, droite: 64, bas: 36, gauche: 72 };

function dessiner(selecteur, points, actives, titreVue) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  const x = d3.scalePoint().domain(points.map(d => d.etiquette)).range([marge.gauche, L - marge.droite]);
  const bas = H - marge.bas;

  // Échelle des panneaux : graduée de 10 000 en 10 000, part de 0.
  const maxPan = d3.max(points, d => d.panneaux);
  const hautPan = Math.ceil(maxPan / PAS_PANNEAUX) * PAS_PANNEAUX;
  const yPan = d3.scaleLinear().domain([0, hautPan]).range([bas, marge.haut]);
  // Échelle de production : part de 0, arrondie au-dessus du maximum.
  const maxProd = d3.max(points, d => d.production);
  const yProd = d3.scaleLinear().domain([0, maxProd]).nice().range([bas, marge.haut]);
  const echelles = { panneaux: yPan, production: yProd };

  // Étiquettes de l'axe des panneaux : un pas lisible (6 graduations au plus), la grille reste tous les 10 000.
  const pasEtiquette = [10000, 20000, 50000, 100000].find(p => hautPan / p <= 6) ?? 100000;

  // La grille suit la première série affichée.
  const premiere = SERIES.find(s => actives.includes(s.cle));
  const grille = d3.axisLeft(premiere?.cle === "production" ? yProd : yPan).tickSize(-(L - marge.gauche - marge.droite)).tickFormat("");
  if (premiere?.cle !== "production") grille.tickValues(d3.range(0, hautPan + 1, PAS_PANNEAUX));
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`).call(grille);

  // Axe X
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${bas})`)
    .call(d3.axisBottom(x).tickSizeOuter(0));

  // Axes Y : seulement pour les séries affichées.
  if (actives.includes("panneaux")) {
    svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
      .call(d3.axisLeft(yPan).tickValues(d3.range(0, hautPan + 1, pasEtiquette)).tickFormat(v => v.toLocaleString("fr-FR")).tickSizeOuter(0));
    svg.append("text").attr("class", "axis-title")
      .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
      .text("Panneaux installés (nombre)");
  }
  if (actives.includes("production")) {
    svg.append("g").attr("class", "axis").attr("transform", `translate(${L - marge.droite},0)`)
      .call(d3.axisRight(yProd).ticks(6).tickFormat(v => v.toString().replace(".", ",")).tickSizeOuter(0));
    svg.append("text").attr("class", "axis-title")
      .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", L - 12).attr("text-anchor", "middle")
      .text("Production solaire (TWh)");
  }

  // Aucune série sélectionnée
  if (!actives.length) {
    svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
      .attr("x", L / 2).attr("y", H / 2).text("Sélectionner une série");
    return;
  }

  // Aires (la série du fond d'abord) + ligne de contour.
  for (const s of SERIES.filter(s => actives.includes(s.cle))) {
    const y = echelles[s.cle];
    svg.append("path").attr("class", "area").attr("fill", s.couleur)
      .attr("d", d3.area().x(d => x(d.etiquette)).y0(bas).y1(d => y(d[s.cle])).curve(d3.curveMonotoneX)(points));
    svg.append("path").attr("class", "area-line").attr("stroke", s.couleur)
      .attr("d", d3.line().x(d => x(d.etiquette)).y(d => y(d[s.cle])).curve(d3.curveMonotoneX)(points));
  }

  // Repère vertical + pop-up : une bande invisible par point (souris et clavier).
  const repere = svg.append("line").attr("class", "repere").attr("y1", marge.haut).attr("y2", bas).attr("hidden", "");
  const pas = x.step();
  const texte = d => `${titreVue === TOUTES ? "" : titreVue + " · "}${d.etiquette} : ` +
    SERIES.filter(s => actives.includes(s.cle)).map(s => `${s.nom.toLowerCase()} ${format[s.cle](d[s.cle])}`).join(" · ");

  svg.append("g").selectAll("rect").data(points).join("rect")
    .attr("class", "bande")
    .attr("x", d => Math.max(marge.gauche, x(d.etiquette) - pas / 2))
    .attr("width", pas)
    .attr("y", marge.haut).attr("height", bas - marge.haut)
    .attr("tabindex", 0)
    .attr("aria-label", texte)
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      repere.attr("x1", x(d.etiquette)).attr("x2", x(d.etiquette)).attr("hidden", null);
      tooltip
        .text(texte(d))
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => { repere.attr("hidden", ""); tooltip.attr("hidden", ""); });
}


// ─── Filtres ─────────────────────────────────────────────────────────────────

const actives = new Set(SERIES.map(s => s.cle));   // au départ : les deux séries
let anneeChoisie = TOUTES;                         // au départ : vue 2015-2025

const conteneur = d3.select(`#filters-${THESE}`);
const groupeSeries = conteneur.append("div").attr("class", "filters").attr("role", "group").attr("aria-label", "Séries affichées");
const groupeAnnees = conteneur.append("div").attr("class", "filters").attr("role", "group").attr("aria-label", "Période affichée");

const boutonsSeries = groupeSeries.selectAll("button").data(SERIES).join("button")
  .attr("type", "button")
  .attr("class", "filter filter--filiere")
  .style("--c", d => d.couleur)
  .text(d => d.nom)
  .on("click", (event, d) => {
    if (actives.has(d.cle)) actives.delete(d.cle);
    else actives.add(d.cle);
    rafraichir();
  });

// Un bouton "Toutes les années" (vue annuelle) puis un bouton par année (vue mensuelle de cette année).
const choixAnnees = [TOUTES, ...ANNEES];
const boutonsAnnees = groupeAnnees.selectAll("button").data(choixAnnees).join("button")
  .attr("type", "button")
  .attr("class", "filter")
  .text(d => d === TOUTES ? "2015-2025" : d)
  .on("click", (event, d) => { anneeChoisie = d; rafraichir(); });

function rafraichir() {
  boutonsSeries.attr("aria-pressed", d => actives.has(d.cle));
  boutonsAnnees.attr("aria-pressed", d => d === anneeChoisie);
  const points = anneeChoisie === TOUTES ? annuel : mensuel(anneeChoisie);
  dessiner(`#chart-${THESE}`, points, SERIES.map(s => s.cle).filter(c => actives.has(c)), anneeChoisie);
}

rafraichir();


// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Production solaire annuelle, panneaux installés et puissance du parc en Nouvelle-Aquitaine (sources : RTE, SDES)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Année", "Production (TWh)", "Panneaux installés (au 31/12)", "Parc solaire (GW, décembre)"]).join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(annuel).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(d.etiquette);
  ligne.append("td").text(d.production.toFixed(2).replace(".", ","));
  ligne.append("td").text(d.panneaux.toLocaleString("fr-FR"));
  ligne.append("td").text(d.parc.toFixed(2).replace(".", ","));
});
