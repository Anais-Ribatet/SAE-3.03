# Préparation des données : docs/datas/raw/ (brut, jamais modifié) -> docs/datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t5.py     (Python 3.8+, aucune dépendance)
# Thèse 5 : évolution du solaire en Nouvelle-Aquitaine de 2015 à 2025. Ce script produit UN SEUL fichier mensuel
# qui fait correspondre les 3 sources sur la même clé (annee, mois) :
#   - production_twh : production solaire du mois (TWh)             <- data-source-2-prod.csv
#   - parc_solaire_gw : puissance du parc solaire du mois (GW)      <- data-source-2-parcs.csv
#   - panneaux_installes : installations raccordées à la fin du trimestre contenant le mois
#     (la source 5 est trimestrielle : janv-mars -> valeur du 31/03, avril-juin -> 30/06, etc.)
# Pour le graphique annuel : production = somme des 12 mois ; panneaux et parc = valeur de décembre.
from pathlib import Path

ANNEES = range(2015, 2026)  # années à garder pour la thèse 5 : 2015 à 2025 inclus
REGION = "Nouvelle-Aquitaine"

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUT_PROD = racine.parent / "docs" / "datas" / "raw" / "data-source-2-prod.csv"
BRUT_PARCS = racine.parent / "docs" / "datas" / "raw" / "data-source-2-parcs.csv"
BRUT_PANNEAUX = racine.parent / "docs" / "datas" / "raw" / "data-source-5.csv"
PROPRE = racine.parent / "docs" / "datas" / "clean" / "t5-data-solaire_2015_2025.csv"


def lire(chemin):
    """Lit un CSV brut (utf-8-sig retire un éventuel BOM) et renvoie les lignes non vides sans l'en-tête."""
    texte = chemin.read_text(encoding="utf-8-sig")
    return [l for l in texte.splitlines()[1:] if l.strip()]


def nombre(texte):
    """'1 274' / '6,356' -> float (retire guillemets, espaces normaux ou insécables, virgule décimale)."""
    propre = "".join(texte.split()).replace(" ", "").replace('"', "")
    return float(propre.replace(",", "."))


# --- 1. Production solaire mensuelle (TWh) ---------------------------------------------------------------------
# Brut : "2021-01 ; Nouvelle-Aquitaine ; Solaire ; 1,356481155"
mensuel = {}  # (année, mois) -> TWh
for ligne in lire(BRUT_PROD):
    cols = [c.strip().strip('"') for c in ligne.split(";")]
    date, region, filiere, valeur = cols[0], cols[1], cols[2], cols[3]
    if region != REGION or filiere != "Solaire":
        continue
    annee, mois = (int(x) for x in date.split("-"))
    if annee in ANNEES:
        mensuel[(annee, mois)] = nombre(valeur)

if not mensuel:
    raise SystemExit(f"Aucune ligne Solaire/{REGION} pour {ANNEES.start}-{ANNEES.stop - 1} dans {BRUT_PROD} : vérifie le séparateur et les dates.")

# Une année incomplète fausserait la comparaison : on refuse de l'écrire.
incompletes = sorted(a for a in ANNEES if sum(1 for (an, _) in mensuel if an == a) != 12)
if incompletes:
    raise SystemExit(f"Années incomplètes (moins de 12 mois) : {incompletes}")

# --- 2. Puissance du parc solaire (GW), par mois ------------------------------------------------------
# Brut : 2014-01;"Nouvelle-Aquitaine";"Solaire";0,77818998
parc = {}  # (année, mois) -> GW
for ligne in lire(BRUT_PARCS):
    cols = [c.strip().strip('"') for c in ligne.split(";")]
    date, region, filiere, valeur = cols[0], cols[1], cols[2], cols[3]
    if region == REGION and filiere == "Solaire":
        annee, mois = (int(x) for x in date.split("-"))
        parc[(annee, mois)] = nombre(valeur)

# --- 3. Nombre de panneaux (installations) raccordées en fin de trimestre --------------------------------------------------
# Brut : ligne 3 = dates (chaque date apparaît 2 fois), ligne 4 = "nombre"/"puissance" en alternance,
# puis une ligne par territoire : "Nouvelle-Aquitaine;;;38;0;53;0;..." (nombre puis puissance pour chaque trimestre).
texte = BRUT_PANNEAUX.read_text(encoding="utf-8-sig").splitlines()
dates = texte[2].split(";")
types = texte[3].split(";")
ligne_region = next((l.split(";") for l in texte if l.startswith(REGION + ";")), None)
if ligne_region is None:
    raise SystemExit(f"Ligne '{REGION}' introuvable dans {BRUT_PANNEAUX}.")

panneaux = {}  # (année, mois de fin de trimestre : 3, 6, 9 ou 12) -> nombre
for i, date in enumerate(dates):
    if date.strip() and types[i].strip() == "nombre":
        jour, mois, annee = date.split("/")
        panneaux[(int(annee), int(mois))] = int(nombre(ligne_region[i]))

# --- 4. Fusion sur (annee, mois), contrôles puis écriture --------------------------------------------------------
def fin_trimestre(mois):
    return ((mois - 1) // 3 + 1) * 3  # 1,2,3 -> 3 ; 4,5,6 -> 6 ; ...

sortie = ["annee,mois,production_twh,panneaux_installes,parc_solaire_gw"]
for (annee, mois), prod in sorted(mensuel.items()):
    cle_panneaux = (annee, fin_trimestre(mois))
    if cle_panneaux not in panneaux or (annee, mois) not in parc:
        raise SystemExit(f"Donnée manquante pour {annee}-{mois:02d} (panneaux {cle_panneaux} ou parc solaire).")
    sortie.append(f"{annee},{mois},{prod:.6f},{panneaux[cle_panneaux]},{parc[(annee, mois)]:.6f}")

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")
