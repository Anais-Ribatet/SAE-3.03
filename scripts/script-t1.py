# Préparation des données : docs/datas/raw/ (brut, jamais modifié) -> docs/datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t1.py     (Python 3.8+, aucune dépendance)
# Thèse 1 : la Nouvelle-Aquitaine exporte de l'électricité grâce à ses énergies renouvelables.
# Ce script produit UN SEUL fichier annuel (8 lignes : 2018 à 2025), à partir d'éCO2mix (data-source-4.csv).
# Les relevés d'éCO2mix sont en MW (un relevé toutes les 30 minutes) : les valeurs écrites sont converties en TWh.
#   - renouvelable_twh      : éolien + solaire + hydraulique + bioénergies
#   - non_renouvelable_twh  : nucléaire + thermique (la base ne sépare pas le thermique fossile du renouvelable)
#   - consommation_twh      : consommation totale
#   - echanges_physiques_twh : échanges physiques MESURÉS par la source (négatifs = la région exporte), gardés pour CONTRÔLER
#     le calcul « production - consommation » fait dans le graphique.
from calendar import isleap
from collections import defaultdict
from pathlib import Path

ANNEES = range(2018, 2026)   # années complètes à garder pour la thèse 1 : 2018 à 2025 inclus
REGION = "Nouvelle-Aquitaine"
NATURE = "Données définitives"
HEURES_PAR_RELEVE = 0.5      # un relevé toutes les 30 minutes
TOLERANCE_RELATIVE = 0.001   # écart toléré (0,1 % de la consommation annuelle) : les relevés sont arrondis au MW, les arrondis s'additionnent

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUT = racine.parent / "docs" / "datas" / "raw" / "data-source-4.csv"
PROPRE = racine.parent / "docs" / "datas" / "clean" / "t1-data-echanges_2018_2025.csv"

# Position des colonnes dans le brut (séparateur « ; ») :
#  3 Date | 6 Consommation | 7 Thermique | 8 Nucléaire | 9 Éolien | 10 Solaire | 11 Hydraulique | 13 Bioénergies | 14 Ech. physiques
COL_DATE, COL_CONSO, COL_ECH = 3, 6, 14
COLS_RENOUVELABLE = (9, 10, 11, 13)       # éolien, solaire, hydraulique, bioénergies
COLS_NON_RENOUVELABLE = (7, 8)            # thermique, nucléaire
COLS_UTILES = (COL_CONSO, COL_ECH, *COLS_RENOUVELABLE, *COLS_NON_RENOUVELABLE)

texte = BRUT.read_text(encoding="utf-8-sig")  # utf-8-sig retire un éventuel BOM
lignes = [l for l in texte.splitlines()[1:] if l.strip()]

# Sommes en MW (puis converties en TWh à la fin) et nombre de relevés par année (contrôle).
somme = defaultdict(lambda: defaultdict(float))   # année -> {"ren", "nonren", "conso", "ech"} -> somme des relevés (MW)
nb_releves = defaultdict(int)
ignores = defaultdict(int)                        # année -> relevés vides ignorés

# Brut : "75;Nouvelle-Aquitaine;Données définitives;2025-12-31;23:30;2025-12-31T23:30:00+01:00;7205;101;6558;704;0;461;0;190;-810;..."
for ligne in lignes:
    cols = [c.strip() for c in ligne.split(";")]
    if cols[1] != REGION or cols[2] != NATURE:
        continue
    annee = int(cols[COL_DATE][:4])
    if annee not in ANNEES:
        continue
    if any(cols[i] == "" for i in COLS_UTILES):   # relevé incomplet : on ne l'additionne pas à moitié
        ignores[annee] += 1
        continue
    v = {i: float(cols[i].replace(",", ".")) for i in COLS_UTILES}
    somme[annee]["ren"] += sum(v[i] for i in COLS_RENOUVELABLE)
    somme[annee]["nonren"] += sum(v[i] for i in COLS_NON_RENOUVELABLE)
    somme[annee]["conso"] += v[COL_CONSO]
    somme[annee]["ech"] += v[COL_ECH]
    nb_releves[annee] += 1

if not somme:
    raise SystemExit(f"Aucune ligne pour {ANNEES.start}-{ANNEES.stop - 1} dans {BRUT} : vérifie le séparateur et les dates.")

# Une année incomplète fausserait la comparaison : on refuse de l'écrire.
# Attendu : 48 relevés par jour x 365 jours (366 les années bissextiles).
for annee in ANNEES:
    attendu = 48 * (366 if isleap(annee) else 365)
    if nb_releves[annee] != attendu or ignores[annee]:
        raise SystemExit(f"Année {annee} incomplète : {nb_releves[annee]} relevés valides ({ignores[annee]} vides), {attendu} attendus.")

def en_twh(somme_mw):
    # Σ des relevés (MW) x 0,5 h = MWh ; / 1 000 000 = TWh
    return somme_mw * HEURES_PAR_RELEVE / 1_000_000

sortie = ["annee,renouvelable_twh,non_renouvelable_twh,consommation_twh,echanges_physiques_twh"]
for annee in ANNEES:
    s = somme[annee]
    ren, nonren, conso, ech = (en_twh(s[k]) for k in ("ren", "nonren", "conso", "ech"))

    # Contrôle : la source donne conso = production + échanges physiques, donc (production - consommation) = -(échanges).
    ecart = abs((ren + nonren - conso) - (-ech))
    if ecart > TOLERANCE_RELATIVE * conso:
        raise SystemExit(f"Année {annee} : (production - consommation) s'écarte de -(échanges physiques) de {ecart:.4f} TWh.")

    sortie.append(f"{annee},{ren:.6f},{nonren:.6f},{conso:.6f},{ech:.6f}")

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")
