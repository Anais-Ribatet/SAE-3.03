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

// Fichier propre : une ligne par jour de 2025 { date, temperature_c, consommation_gwh }
const lignes = await d3.csv("./datas/clean/t3-data-temperature-consommation_2025.csv", d3.autoType);
const jours = lignes.map(d => ({ date: d.date, temperature: d.temperature_c, conso: d.consommation_gwh }));

// Droite de tendance (moindres carrés) : conso = pente × température + origine.
const mx = d3.mean(jours, d => d.temperature);
const my = d3.mean(jours, d => d.conso);
const pente = d3.sum(jours, d => (d.temperature - mx) * (d.conso - my)) / d3.sum(jours, d => (d.temperature - mx) ** 2);
const origine = my - pente * mx;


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

  // Un point par jour.
  svg.append("g").selectAll("circle").data(jours).join("circle")
    .attr("class", "point-jour")
    .attr("cx", d => x(d.temperature))
    .attr("cy", d => y(d.conso))
    .attr("r", 4)
    .on("mousemove", (event, d) => {
      tooltip
        .text(`${formatDate(new Date(d.date))} · ${format.temp(d.temperature)} · ${format.gwh(d.conso)}`)
        .style("left", `${event.clientX}px`)
        .style("top", `${event.clientY - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave", () => tooltip.attr("hidden", ""));

  // Droite de tendance, tracée sur l'étendue des températures observées.
  const [x0, x1] = d3.extent(jours, d => d.temperature);
  svg.append("line").attr("class", "tendance").attr("pointer-events", "none")
    .attr("x1", x(x0)).attr("y1", y(pente * x0 + origine))
    .attr("x2", x(x1)).attr("y2", y(pente * x1 + origine));
  svg.append("text").attr("class", "etiquette-ligne")
    .attr("x", x(x1) - 4).attr("y", y(pente * x1 + origine) - 10).attr("text-anchor", "end")
    .text("Droite de tendance");
}

dessiner(`#chart-${THESE}`);


// ─── Tableau de valeurs (alternative textuelle au graphique) ─────────────────

const tableau = d3.select(`#table-${THESE}`);
tableau.append("caption").text("Température moyenne et consommation d'électricité de chaque jour de 2025 (sources : Météo-France, éCO2mix)");
tableau.append("thead").append("tr").selectAll("th")
  .data(["Date", "Température (°C)", "Consommation (GWh)"]).join("th").attr("scope", "col").text(d => d);
tableau.append("tbody").selectAll("tr").data(jours).join("tr").each(function (d) {
  const ligne = d3.select(this);
  ligne.append("th").attr("scope", "row").text(formatDate(new Date(d.date)));
  ligne.append("td").text(d.temperature.toFixed(1).replace(".", ","));
  ligne.append("td").text(d.conso.toFixed(1).replace(".", ","));
});
