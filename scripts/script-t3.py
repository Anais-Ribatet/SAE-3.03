# Préparation des données : docs/datas/raw/ (brut, jamais modifié) -> docs/datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t3.py     (Python 3.8+, aucune dépendance)
# Thèse 3 : plus il fait froid, plus la consommation d'électricité de la région augmente.
# Ce script croise, par la DATE, deux bases sur les années 2023, 2024 et 2025 et produit UN SEUL fichier (une ligne par jour) :
#   - annee           : année du jour (permet de colorer les points par année)
#   - temperature_c   : température moyenne du jour (°C) = moyenne de la TM des stations ayant une valeur ce jour-là
#                       <- data-source-3.csv (2025) et data-source-2-annéSup.csv (2023-2024), Météo-France, mêmes 17 stations
#   - consommation_gwh : consommation du jour (GWh) = somme des 48 relevés d'une demi-heure (MW) x 0,5 h / 1 000
#                       <- data-source-4.csv (éCO2mix)
# Le graphique (scatter plot) place la température en abscisse et la consommation en ordonnée.
from pathlib import Path

ANNEES = ("2023", "2024", "2025")  # années complètes et définitives communes aux deux bases
REGION = "Nouvelle-Aquitaine"
NATURE = "Données définitives"
RELEVES_PAR_JOUR = 48  # un relevé toutes les 30 minutes
HEURES_PAR_RELEVE = 0.5  # MW pendant 30 minutes = MW x 0,5 = MWh

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUTS_METEO = [racine.parent / "docs" / "datas" / "raw" / "data-source-3.csv",
                racine.parent / "docs" / "datas" / "raw" / "data-source-2-annéSup.csv"]
BRUT_ECO2MIX = racine.parent / "docs" / "datas" / "raw" / "data-source-4.csv"
PROPRE = racine.parent / "docs" / "datas" / "clean" / "t3-data-temperature-consommation_2023_2025.csv"


def lire(chemin):
    """Lit un CSV brut (utf-8-sig retire un éventuel BOM) et renvoie les lignes non vides sans l'en-tête."""
    texte = chemin.read_text(encoding="utf-8-sig")
    return [l for l in texte.splitlines()[1:] if l.strip()]


def nombre(texte):
    """'5.4' / '244,9' -> float (retire guillemets et espaces, accepte le point ou la virgule décimale)."""
    propre = "".join(texte.split()).replace('"', "")
    return float(propre.replace(",", "."))


# --- 1. Température Météo-France : moyenne des stations pour chaque jour ---------------------------------------------
# Brut : "87009003;BEAUMONT DU LAC;20250101;5.4" (TM peut être vide : la station est alors ignorée ce jour-là)
# Le fichier 2023-2024 est un export plus large (colonnes LAT, LON, RR, TN, TX...) et couvre des centaines de stations
# depuis 1962 : on repère les colonnes par leur nom et on ne garde que les 17 stations déjà utilisées pour 2025.
def colonnes_meteo(chemin):
    entete = chemin.read_text(encoding="utf-8-sig").splitlines()[0].split(";")
    return entete.index("NUM_POSTE"), entete.index("AAAAMMJJ"), entete.index("TM")

stations = set()  # numéros des stations de la référence 2025 (data-source-3.csv)
for ligne in lire(BRUTS_METEO[0]):
    stations.add(ligne.split(";")[0].strip())

temperatures = {}  # "2025-01-01" -> liste des TM des stations
for chemin in BRUTS_METEO:
    i_poste, i_jour, i_tm = colonnes_meteo(chemin)
    for ligne in lire(chemin):
        cols = [c.strip() for c in ligne.split(";")]
        jour, valeur = cols[i_jour], cols[i_tm]
        if cols[i_poste] not in stations or jour[:4] not in ANNEES or not valeur:
            continue
        cle = f"{jour[:4]}-{jour[4:6]}-{jour[6:8]}"
        temperatures.setdefault(cle, []).append(nombre(valeur))

# --- 2. Consommation éCO2mix : somme des 48 relevés de chaque jour --------------------------------------------------
# Brut : "75;Nouvelle-Aquitaine;Données définitives;2025-12-31;23:30;2025-12-31T23:30:00+01:00;7205;101;..."
somme_mw = {}  # "2025-12-31" -> somme des relevés en MW
nb_releves = {}  # "2025-12-31" -> nombre de relevés trouvés (contrôle)
for ligne in lire(BRUT_ECO2MIX):
    cols = [c.strip() for c in ligne.split(";")]
    region, nature, jour, valeur = cols[1], cols[2], cols[3], cols[6]
    if region != REGION or nature != NATURE or jour[:4] not in ANNEES or not valeur:
        continue
    somme_mw[jour] = somme_mw.get(jour, 0.0) + nombre(valeur)
    nb_releves[jour] = nb_releves.get(jour, 0) + 1

if not temperatures or not somme_mw:
    raise SystemExit(f"Aucune donnée {ANNEES} (températures : {len(temperatures)} jours, consommation : {len(somme_mw)} jours) : vérifie le séparateur et les dates.")

# Un jour incomplet fausserait le total : on refuse de l'écrire.
incomplets = sorted(f"{j} ({n}/{RELEVES_PAR_JOUR})" for j, n in nb_releves.items() if n != RELEVES_PAR_JOUR)
if incomplets:
    raise SystemExit(f"Jours de consommation incomplets : {incomplets}")

# Le croisement par date ne doit perdre aucun jour : les deux bases doivent couvrir exactement les mêmes dates.
sans_temperature = sorted(set(somme_mw) - set(temperatures))
sans_consommation = sorted(set(temperatures) - set(somme_mw))
if sans_temperature or sans_consommation:
    raise SystemExit(f"Dates non communes : sans température {sans_temperature}, sans consommation {sans_consommation}")

# --- 3. Écriture : une ligne par jour, dans l'ordre chronologique ---------------------------------------------------
sortie = ["date,annee,temperature_c,consommation_gwh"]
for jour in sorted(somme_mw):
    temperature = sum(temperatures[jour]) / len(temperatures[jour])
    gwh = somme_mw[jour] * HEURES_PAR_RELEVE / 1_000  # MW par demi-heure -> MWh -> GWh
    sortie.append(f"{jour},{jour[:4]},{temperature:.2f},{gwh:.3f}")

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")
