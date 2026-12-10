// Préparation des données : data/raw/ (brut, jamais modifié) -> data/clean/ (utilisé par les graphiques).
// Usage : node scripts/script-t4.js     (Node 18+, aucune dépendance)
// Ce script isole les années choisies et garde TOUTES les filières (le filtre se fait dans le graphique).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ANNEES = [2021, 2022]; // années à isoler pour la thèse 4

// Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
const racine = new URL("./", import.meta.url);
const BRUT = fileURLToPath(new URL("../datas/raw/data-source-2-prod.csv", racine));
const PROPRE = fileURLToPath(new URL("../datas/clean/t4-data-production_2021_2022.csv", racine));

const texte = readFileSync(BRUT, "utf8").replace(/^﻿/, ""); // retire un éventuel BOM
const lignes = texte.split(/\r?\n/).slice(1).filter(Boolean);

const sortie = ["annee,mois,filiere,production_twh"];
for (const ligne of lignes) {
  // Brut : "2021-01 ; Nouvelle-Aquitaine ; Énergie produite ; 6,356481155"
  const [date, , filiere, valeur] = ligne.split(";").map(c => c.trim());
  const [annee, mois] = date.split("-");
  if (!ANNEES.includes(+annee)) continue;
  sortie.push(`${+annee},${+mois},${filiere},${valeur.replace(",", ".")}`);
}

if (sortie.length === 1) throw new Error(`Aucune ligne pour ${ANNEES.join(", ")} dans ${BRUT} : vérifie le séparateur et les dates.`);
writeFileSync(PROPRE, sortie.join("\n") + "\n");
console.log(`${sortie.length - 1} lignes écrites dans ${PROPRE}`);
