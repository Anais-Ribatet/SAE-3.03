import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// ─── Constantes ──────────────────────────────────────────────────────────────

const THESE = "t3";                      // code de la thèse : doit correspondre aux id du HTML (chart-t3, table-t3)

const format = {
  temp: v => v.toFixed(1).replace(".", ",") + " °C",
  gwh: v => v.toFixed(1).replace(".", ",") + " GWh",
};

// d3.autoType convertit "2025-01-15" en Date (minuit UTC) : on la formate en UTC pour ne jamais décaler d'un jour.
const formatDate = d3.utcFormat("%d/%m/%Y");


// ─── Données ─────────────────────────────────────────────────────────────────

// Fichier propre : une ligne par jour de 2023 à 2025 { date, annee, temperature_c, consommation_gwh }
const lignes = await d3.csv("./datas/clean/t3-data-temperature-consommation_2023_2025.csv", d3.autoType);
const jours = lignes.map(d => ({ date: d.date, annee: d.annee, temperature: d.temperature_c, conso: d.consommation_gwh }));

// Une couleur par année (définies dans style.css). 2025, l'année de référence, est dessinée en dernier : elle reste au premier plan.
const ANNEES = [2023, 2024, 2025];


// ─── Dessin du scatter plot ──────────────────────────────────────────────────

const L = 800, H = 420;
const marge = { haut: 24, droite: 24, bas: 44, gauche: 64 };

function dessiner(selecteur) {
  d3.select(selecteur).selectAll("svg").remove();
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  // Échelles : l'axe vertical part de 0 ; l'axe horizontal est arrondi autour des températures observées.
  const x = d3.scaleLinear().domain(d3.extent(jours, d => d.temperature)).nice().range([marge.gauche, L - marge.droite]);
  const y = d3.scaleLinear().domain([0, d3.max(jours, d => d.conso)]).nice().range([H - marge.bas, marge.haut]);

  // Grille + axes
  svg.append("g").attr("class", "grid").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).tickSize(-(L - marge.gauche - marge.droite)).tickFormat(""));
  svg.append("g").attr("class", "axis").attr("transform", `translate(0,${H - marge.bas})`)
    .call(d3.axisBottom(x).ticks(8).tickSizeOuter(0));
  svg.append("g").attr("class", "axis").attr("transform", `translate(${marge.gauche},0)`)
    .call(d3.axisLeft(y).ticks(6).tickFormat(v => v.toFixed(0)).tickSizeOuter(0));
  svg.append("text").attr("class", "axis-title").attr("text-anchor", "middle")
    .attr("x", (marge.gauche + L - marge.droite) / 2).attr("y", H - 6)
    .text("Température moyenne du jour (°C)");
  svg.append("text").attr("class", "axis-title")
    .attr("transform", "rotate(-90)").attr("x", -H / 2).attr("y", 14).attr("text-anchor", "middle")
    .text("Consommation du jour (GWh)");

  // Légende : une pastille par année.
  const legende = svg.append("g").attr("class", "legende").attr("transform", `translate(${L - marge.droite - 190},${marge.haut + 6})`);
  ANNEES.forEach((a, i) => {
    const g = legende.append("g").attr("transform", `translate(${i * 64},0)`);
    g.append("circle").attr("class", `point-jour a${a}`).attr("r", 5).attr("pointer-events", "none");
    g.append("text").attr("class", "etiquette-legende").attr("x", 10).attr("y", 4).text(a);
  });

  // Un point par jour.
  svg.append("g").selectAll("circle").data([...jours].sort((a, b) => a.annee - b.annee)).join("circle")
    .attr("class", d => `point-jour a${d.annee}`)
    .attr("cx", d => x(d.temperature))
    .attr("cy", d => y(d.conso))
    .attr("r", 3.5)
    .on("mousemove", (event, d) => {
      tooltip
        .text(`${formatDate(new Date(d.date))} · ${format.temp(d.temperature)} · ${format.gwh(d.conso)}`)
        .style("left", `${event.clientX}px`)
        .style("top", `${event.clientY - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave", () => tooltip.attr("hidden", ""));
}

dessiner(`#chart-${THESE}`);


// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Température moyenne et consommation d'électricité de chaque jour de 2023, 2024 et 2025 (sources : Météo-France, éCO2mix)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Date", "Température (°C)", "Consommation (GWh)"]).join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(jours).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(formatDate(new Date(d.date)));
  ligne.append("td").text(d.temperature.toFixed(1).replace(".", ","));
  ligne.append("td").text(d.conso.toFixed(1).replace(".", ","));
});
