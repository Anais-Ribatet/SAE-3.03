# Préparation des données : docs/datas/raw/ (brut, jamais modifié) -> docs/datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t4.py     (Python 3.8+, aucune dépendance)
# Ce script additionne les 12 mois de chaque année (2018 à 2025) pour obtenir la production annuelle
# de chaque filière. Toutes les filières sont gardées (le filtre se fait dans le graphique).
from collections import defaultdict
from pathlib import Path

ANNEES = range(2018, 2026)  # années à garder pour la thèse 4 : 2018 à 2025 inclus

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUT = racine.parent / "docs" / "datas" / "raw" / "data-source-2-prod.csv"
PROPRE = racine.parent / "docs" / "datas" / "clean" / "t4-data-production_2018_2025.csv"

texte = BRUT.read_text(encoding="utf-8-sig")  # utf-8-sig retire un éventuel BOM
lignes = [l for l in texte.splitlines()[1:] if l.strip()]

totaux = defaultdict(float)  # (année, filière) -> somme des mois en TWh
nb_mois = defaultdict(int)   # (année, filière) -> nombre de mois trouvés (contrôle)
for ligne in lignes:
    # Brut : "2021-01 ; Nouvelle-Aquitaine ; Énergie produite ; 6,356481155"
    cols = [c.strip() for c in ligne.split(";")]
    date, filiere, valeur = cols[0], cols[2], cols[3]
    annee = int(date.split("-")[0])
    if annee not in ANNEES:
        continue
    totaux[(annee, filiere)] += float(valeur.replace(",", "."))
    nb_mois[(annee, filiere)] += 1

if not totaux:
    raise SystemExit(f"Aucune ligne pour {ANNEES.start}-{ANNEES.stop - 1} dans {BRUT} : vérifie le séparateur et les dates.")

# Une année incomplète fausserait la comparaison : on refuse de l'écrire.
incompletes = sorted({a for (a, _), n in nb_mois.items() if n != 12})
if incompletes:
    raise SystemExit(f"Années incomplètes (moins de 12 mois) : {incompletes}")

sortie = ["annee,filiere,production_twh"]
for (annee, filiere), total in sorted(totaux.items()):
    sortie.append(f"{annee},{filiere},{total:.6f}")

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")
