# Préparation des données : datas/raw/ (brut, jamais modifié) -> datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t4.py     (Python 3.8+, aucune dépendance)
# Ce script isole les années choisies et garde TOUTES les filières (le filtre se fait dans le graphique).
from pathlib import Path

ANNEES = [2021, 2022, 2023]  # années à isoler pour la thèse 4

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUT = racine.parent / "datas" / "raw" / "data-source-2-prod.csv"
PROPRE = racine.parent / "datas" / "clean" / "t4-data-production_2021_2022.csv"

texte = BRUT.read_text(encoding="utf-8-sig")  # utf-8-sig retire un éventuel BOM
lignes = [l for l in texte.splitlines()[1:] if l]

sortie = ["annee,mois,filiere,production_twh"]
for ligne in lignes:
    # Brut : "2021-01 ; Nouvelle-Aquitaine ; Énergie produite ; 6,356481155"
    cols = [c.strip() for c in ligne.split(";")]
    date, filiere, valeur = cols[0], cols[2], cols[3]
    annee, mois = date.split("-")
    if int(annee) not in ANNEES:
        continue
    sortie.append(f"{int(annee)},{int(mois)},{filiere},{valeur.replace(',', '.', 1)}")

if len(sortie) == 1:
    raise SystemExit(
        f"Aucune ligne pour {', '.join(map(str, ANNEES))} dans {BRUT} : vérifie le séparateur et les dates."
    )

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")


