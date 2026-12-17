import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const THESE = "t1";                      // code de la thèse : doit correspondre aux id du HTML (chart-t1, filters-t1, table-t1)

const ANNEES = d3.range(2018, 2026);     // axe des abscisses : 2018 à 2025

// Ordre = ordre d'empilement (de bas en haut). `cle` = nom de la colonne dans le fichier propre.
// Les couleurs sont définies dans style.css.
const CATEGORIES = [
  { nom: "Renouvelable",     cle: "renouvelable_twh",     couleur: "var(--p-renouvelable)" },
  { nom: "Non renouvelable", cle: "non_renouvelable_twh", couleur: "var(--p-non-renouvelable)" },
];

const format = v => v.toFixed(1).replace(".", ",").replace("-", "−");
const formatSigne = v => (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(1).replace(".", ",");


// ─── Données ─────────────────────────────────────────────────────────────────

// Fichier propre : une ligne par année { annee, renouvelable_twh, non_renouvelable_twh, consommation_twh, echanges_physiques_twh }
const lignes = await d3.csv("./datas/clean/t1-data-echanges_2018_2025.csv", d3.autoType);
const annuel = lignes.filter(d => ANNEES.includes(d.annee)).sort((a, b) => a.annee - b.annee);

// Cœur de la visualisation : tout dépend des catégories sélectionnées.
//   production sélectionnée = somme des catégories cochées
//   échange                 = production sélectionnée - consommation totale   (> 0 : la région exporte ; < 0 : elle importe)
const production = (d, actives) => d3.sum(actives, c => d[c.cle]);
const echange = (d, actives) => production(d, actives) - d.consommation_twh;


// ─── Dessin du graphique : barres empilées + ligne d'échange ─────────────────

const L = 800, H = 420;
const marge = { haut: 44, droite: 88, bas: 36, gauche: 64 };

// Échelle verticale FIXE : on regarde les 3 cas possibles (renouvelable seul, non renouvelable seul, les deux)
// pour que l'axe ne bouge pas quand on change de filtre. Elle part au moins de 0 (les barres démarrent à 0).
const cas = [[CATEGORIES[0]], [CATEGORIES[1]], CATEGORIES];
const valeurs = annuel.flatMap(d => cas.flatMap(c => [production(d, c), echange(d, c)]));
const BAS_Y = Math.floor(Math.min(0, d3.min(valeurs)) / 10) * 10;
const HAUT_Y = Math.ceil(d3.max(valeurs) / 10) * 10;

// `actives` = liste des catégories à empiler (dans l'ordre de CATEGORIES).
// Le graphique est entièrement redessiné à chaque changement de filtre.
function dessiner(selecteur, donnees, actives) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  const x = d3.scaleBand().domain(ANNEES).range([marge.gauche, L - marge.droite]).padding(0.25);
  const y = d3.scaleLinear().domain([BAS_Y, HAUT_Y]).range([H - marge.bas, marge.haut]);
  const centre = d => x(d.annee) + x.bandwidth() / 2;
  const graduations = d3.range(BAS_Y, HAUT_Y + 1, 10);

  // Grille + axes (l'axe horizontal est placé sur le 0, pas en bas : les échanges négatifs passent dessous)
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickValues(graduations).tickSize(-(L - marge.gauche - marge.droite)).tickFormat(""));
  svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickValues(graduations).tickFormat(v => String(v).replace("-", "−")).tickSizeOuter(0));
  svg.append("text").attr("class", "axis-title")
    .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
    .text("Énergie sur l'année (TWh)");

  // Ligne du 0 : production = consommation. Au-dessus la région exporte, en dessous elle importe.
  svg.append("line").attr("class", "zero")
    .attr("x1", marge.gauche).attr("x2", L - marge.droite).attr("y1", y(0)).attr("y2", y(0));
  svg.append("text").attr("class", "axis-title").attr("x", L - marge.droite + 8).attr("y", y(0) - 6).text("↑ exporte");
  svg.append("text").attr("class", "axis-title").attr("x", L - marge.droite + 8).attr("y", y(0) + 16).text("↓ importe");

  // Axe des années, placé tout en bas
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - marge.bas})`)
    .call(d3.axisBottom(x).tickFormat(d3.format("d")).tickSizeOuter(0));

  // Aucune catégorie sélectionnée
  if (!actives.length) {
    svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
      .attr("x", (marge.gauche + L - marge.droite) / 2).attr("y", H / 2).text("Sélectionner une catégorie");
    return;
  }

  // Légende de la ligne : sa formule suit le filtre.
  const formule = `Échange physique = ${actives.map(c => c.nom.toLowerCase()).join(" + ")} − consommation`;
  svg.append("line").attr("class", "ligne-echange").attr("x1", marge.gauche).attr("x2", marge.gauche + 28).attr("y1", 16).attr("y2", 16);
  svg.append("text").attr("class", "axis-title").attr("x", marge.gauche + 36).attr("y", 20).text(formule);

  // Barres empilées : un <rect> par (année, catégorie).
  const segments = d3.stack().keys(actives.map(c => c.cle)).value((d, k) => d[k])(donnees)
    .flatMap(s => s.map(d => ({ cle: s.key, annee: d.data.annee, bas: d[0], haut: d[1] })));
  const couleur = Object.fromEntries(CATEGORIES.map(c => [c.cle, c.couleur]));

  svg.append("g").selectAll("rect").data(segments).join("rect")
    .attr("class", "bar")
    .attr("x", d => x(d.annee))
    .attr("y", d => y(d.haut))
    .attr("width", x.bandwidth())
    .attr("height", d => y(d.bas) - y(d.haut))
    .attr("fill", d => couleur[d.cle]);

  // Production totale sélectionnée au-dessus de chaque barre.
  svg.append("g").attr("pointer-events", "none")
    .selectAll("text").data(donnees).join("text")
    .attr("class", "bar-label")
    .attr("x", centre)
    .attr("y", d => y(production(d, actives)) - 6)
    .attr("text-anchor", "middle")
    .text(d => format(production(d, actives)));

  // Ligne d'échange : (production sélectionnée - consommation). Un trait de la couleur de fond dessous la détache des barres.
  const ligne = d3.line().x(centre).y(d => y(echange(d, actives)));
  svg.append("path").attr("class", "ligne-contour").attr("d", ligne(donnees));
  svg.append("path").attr("class", "ligne-echange").attr("d", ligne(donnees));
  svg.append("g").attr("pointer-events", "none").selectAll("circle").data(donnees).join("circle")
    .attr("class", "point-echange")
    .attr("cx", centre).attr("cy", d => y(echange(d, actives))).attr("r", 4);
  svg.append("g").attr("pointer-events", "none").selectAll("text").data(donnees).join("text")
    .attr("class", "etiquette-ligne")
    .attr("x", centre).attr("y", d => y(echange(d, actives)) - 10)
    .attr("text-anchor", "middle")
    .text(d => formatSigne(echange(d, actives)));

  // Repère + pop-up : une bande invisible par année (souris et clavier).
  const repere = svg.append("line").attr("class", "repere").attr("y1", marge.haut).attr("y2", H - marge.bas).style("display", "none");   // SVG ignore l'attribut hidden : on utilise display
  const texte = d => [
    `${d.annee}`,
    ...actives.map(c => `${c.nom} : ${format(d[c.cle])} TWh`),
    `Consommation : ${format(d.consommation_twh)} TWh`,
    `Échange (production − consommation) : ${formatSigne(echange(d, actives))} TWh`,
    // Contrôle : avec les deux catégories, le calcul retrouve l'échange mesuré par éCO2mix (signe inversé : mesuré négatif = exporte)
    ...(actives.length === CATEGORIES.length ? [`Échange mesuré (éCO2mix) : ${formatSigne(-d.echanges_physiques_twh)} TWh`] : []),
  ].join("\n");

  svg.append("g").selectAll("rect").data(donnees).join("rect")
    .attr("class", "bande")
    .attr("x", d => x(d.annee) - (x.step() - x.bandwidth()) / 2)
    .attr("width", x.step())
    .attr("y", marge.haut).attr("height", H - marge.bas - marge.haut)
    .attr("tabindex", 0)
    .attr("aria-label", d => texte(d).replaceAll("\n", ", "))
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      repere.attr("x1", centre(d)).attr("x2", centre(d)).style("display", null);
      tooltip
        .text(texte(d))
        .style("white-space", "pre-line")
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 20 * (actives.length + 3)}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => { repere.style("display", "none"); tooltip.attr("hidden", ""); });
}


// ─── Filtres ─────────────────────────────────────────────────────────────────

const actives = new Set(CATEGORIES.map(c => c.cle));   // au départ : tout est sélectionné

const conteneur = d3.select(`#filters-${THESE}`);

const boutonToutes = conteneur.append("button")
  .attr("type", "button")
  .attr("class", "filter filter--all")
  .text("Toutes")
  .on("click", () => {
    if (actives.size === CATEGORIES.length) actives.clear();           // tout est sélectionné → on désélectionne tout
    else CATEGORIES.forEach(c => actives.add(c.cle));                  // sinon → on sélectionne tout
    rafraichir();
  });

const boutons = conteneur.selectAll("button.filter--filiere").data(CATEGORIES).join("button")
  .attr("type", "button")
  .attr("class", "filter filter--filiere")
  .style("--c", d => d.couleur)
  .text(d => d.nom)
  .on("click", (event, d) => {
    if (actives.has(d.cle)) actives.delete(d.cle);
    else actives.add(d.cle);
    rafraichir();
  });

// "Toutes" n'a pas d'état propre : il est actif quand les 2 catégories le sont.
function rafraichir() {
  const choisies = CATEGORIES.filter(c => actives.has(c.cle));
  boutonToutes.attr("aria-pressed", choisies.length === CATEGORIES.length);
  boutons.attr("aria-pressed", d => actives.has(d.cle));
  dessiner(`#chart-${THESE}`, annuel, choisies);
}

rafraichir();


// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Production par catégorie, consommation et échange d'électricité en Nouvelle-Aquitaine, en TWh (source : éCO2mix)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Année", "Renouvelable", "Non renouvelable", "Production totale", "Consommation", "Production − consommation", "Échanges physiques mesurés (négatif = exporte)"])
  .join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(annuel).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(d.annee);
  [d.renouvelable_twh, d.non_renouvelable_twh, production(d, CATEGORIES), d.consommation_twh, echange(d, CATEGORIES), d.echanges_physiques_twh]
    .forEach(v => ligne.append("td").text(format(v)));
});
