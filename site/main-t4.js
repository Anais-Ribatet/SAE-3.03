import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";


// Chargement des données propres (produites par scripts/script-t4.js).

const MOIS = ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin",
  "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."];

// Retourne une ligne par couple (année, mois) pour une filière : { annee, mois (0-11), valeur (TWh) }
async function chargerProduction(url, annees, filiere) {
  const lignes = await d3.csv(url, d3.autoType);
  const donnees = lignes
    .filter(d => d.filiere === filiere && annees.includes(d.annee))
    .map(d => ({ annee: d.annee, mois: d.mois - 1, valeur: d.production_twh }));

  return donnees;
}

// Dessin du barplot groupé avec D3.

const L = 800, H = 420;
const marge = { haut: 16, droite: 16, bas: 36, gauche: 56 };

function dessinerBarplot(selecteur, donnees, annees, couleurs) {
  const svg = d3.select(selecteur).append("svg").attr("viewBox", `0 0 ${L} ${H}`);
  const tooltip = d3.select("#tooltip");

  // Échelles : mois (groupes) > années (barres) ; l'axe Y part de 0.
  const x0 = d3.scaleBand().domain(d3.range(12)).range([marge.gauche, L - marge.droite]).paddingInner(0.2);
  const x1 = d3.scaleBand().domain(annees).range([0, x0.bandwidth()]).padding(0.08);
  const y = d3.scaleLinear()
    .domain([0, d3.max(donnees, d => d.valeur)]).nice()
    .range([H - marge.bas, marge.haut]);
  const couleur = d3.scaleOrdinal().domain(annees).range(couleurs);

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

  // Barres : un <g> par mois, deux <rect> dedans (une par année).
  svg.append("g").selectAll("g").data(d3.group(donnees, d => d.mois)).join("g")
    .attr("transform", ([mois]) => `translate(${x0(mois)},0)`)
    .selectAll("rect").data(([, lignes]) => lignes).join("rect")
    .attr("class", "bar")
    .attr("x", d => x1(d.annee))
    .attr("y", d => y(d.valeur))
    .attr("width", x1.bandwidth())
    .attr("height", d => y(0) - y(d.valeur))
    .attr("rx", 2)
    .attr("fill", d => couleur(d.annee))
    .attr("tabindex", 0)
    .attr("aria-label", d => `${MOIS[d.mois]} ${d.annee} : ${format(d.valeur)} TWh`)
    .on("mousemove focus", (event, d) => {
      const r = event.currentTarget.getBoundingClientRect();
      tooltip.hidden = false;
      tooltip.text(`${MOIS[d.mois]} ${d.annee} : ${format(d.valeur)} TWh`)
        .style("left", `${event.clientX ?? r.x + r.width / 2}px`)
        .style("top", `${(event.clientY ?? r.y) - 36}px`)
        .attr("hidden", null);
    })
    .on("mouseleave blur", () => tooltip.attr("hidden", ""));
}

const format = v => v.toFixed(2).replace(".", ",");


// Trier les données dans le graphique

const FILIERE = "Énergie produite"; // total toutes filières
const ANNEES = [2021, 2022];            // l'année avant l'effondrement supposé, puis 2022
const COULEURS = ["var(--year-a)", "var(--year-b)"];

const donnees = await chargerProduction("../datas/clean/t4-data-production_2021_2022.csv", ANNEES, FILIERE);
dessinerBarplot("#chart", donnees, ANNEES, COULEURS);

// Légende
document.getElementById("legend").innerHTML = ANNEES
  .map((a, i) => `<span style="--c:${COULEURS[i]}">${a}</span>`).join("");
