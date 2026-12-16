# Préparation des données : docs/datas/raw/ (brut, jamais modifié) -> docs/datas/clean/ (utilisé par les graphiques).
# Usage : python scripts/script-t2.py     (Python 3.8+, aucune dépendance)
# Thèse 2 : en Nouvelle-Aquitaine, on consomme plus d'électricité en hiver qu'en été.
# Ce script produit UN SEUL fichier saisonnier (12 lignes : 6 hivers + 6 étés) :
#   - consommation_twh : total de la saison (TWh) = somme de tous les relevés d'une demi-heure en MWh, divisée par 1 000 000
#     (comme dans la thèse : on additionne les relevés)  <- data-source-4.csv (éCO2mix)
#   - consommation_moyenne_mwh : consommation moyenne de la saison (MWh), pour comparer hiver et été directement
#   - sdes_consommation : somme des 3 mois de la saison dans la source SDES, pour CONTRÔLER le résultat
#     (colonne vide après 2022, la source SDES s'arrête en décembre 2022 ; unité d'origine de la source, jamais mélangée avec les TWh)
#     (colonne vide après 2022, la source SDES s'arrête en décembre 2022 ; unité d'origine de la source, jamais mélangée avec les TWh)
# Saisons : hiver N = décembre N-1 + janvier N + février N (hiver 2020 = hiver 2019-2020) ; été N = juin + juillet + août N.
# Période : hiver 2019-2020 à été 2025 (l'été 2019 est écarté : la période commence en décembre 2019).
from datetime import date
from pathlib import Path

ANNEES = range(2020, 2026)  # années à garder pour la thèse 2 : 2020 à 2025 inclus
REGION = "Nouvelle-Aquitaine"
NATURE = "Données définitives"
RELEVES_PAR_JOUR = 48  # un relevé toutes les 30 minutes
HEURES_PAR_RELEVE = 0.5 # durée d'un relevé (30min = 0.5h)

# Chemins calculés depuis l'emplacement du script : on peut le lancer depuis n'importe quel dossier.
racine = Path(__file__).resolve().parent
BRUT_ECO2MIX = racine.parent / "docs" / "datas" / "raw" / "data-source-4.csv"
BRUT_SDES = racine.parent / "docs" / "datas" / "raw" / "data-source-1.csv"
PROPRE = racine.parent / "docs" / "datas" / "clean" / "t2-data-saisons_2020_2025.csv"


def lire(chemin):
    """Lit un CSV brut (utf-8-sig retire un éventuel BOM) et renvoie les lignes non vides sans l'en-tête."""
    texte = chemin.read_text(encoding="utf-8-sig")
    return [l for l in texte.splitlines()[1:] if l.strip()]


def nombre(texte):
    """'244,9' / '5958' -> float (retire guillemets, espaces normaux ou insécables, virgule décimale)."""
    propre = "".join(texte.split()).replace('"', "")
    return float(propre.replace(",", "."))


def saison(annee, mois):
    """(année, mois) -> (saison, année de la saison) ou None si le mois n'est ni hiver ni été.
    Décembre appartient à l'hiver de l'année SUIVANTE (décembre 2019 -> hiver 2020)."""
    if mois == 12:
        return "hiver", annee + 1
    if mois in (1, 2):
        return "hiver", annee
    if mois in (6, 7, 8):
        return "ete", annee
    return None


# --- 1. Consommation éCO2mix : somme des relevés de chaque saison ---------------------------------------------------
# Brut : "75;Nouvelle-Aquitaine;Données définitives;2025-12-31;23:30;2025-12-31T23:30:00+01:00;7205;101;..."
somme_mw = {}  # (saison, année) -> somme des relevés en MWh
nb_releves = {}  # (saison, année) -> nombre de relevés trouvés (contrôle)
for ligne in lire(BRUT_ECO2MIX):
    cols = [c.strip() for c in ligne.split(";")]
    region, nature, jour, valeur = cols[1], cols[2], cols[3], cols[6]
    if region != REGION or nature != NATURE or not valeur:  # relevé vide (ex. 2013-01-01 00:00) : ignoré
        continue
    annee, mois = int(jour[:4]), int(jour[5:7])
    cle = saison(annee, mois)
    if cle is None or cle[1] not in ANNEES:
        continue
    somme_mw[cle] = somme_mw.get(cle, 0.0) + nombre(valeur)
    nb_releves[cle] = nb_releves.get(cle, 0) + 1

if not somme_mw:
    raise SystemExit(f"Aucune ligne {REGION}/{NATURE} pour {ANNEES.start}-{ANNEES.stop - 1} dans {BRUT_ECO2MIX} : vérifie le séparateur et les dates.")


def jours_saison(nom, annee):
    """Nombre de jours attendus dans la saison (tient compte des années bissextiles)."""
    if nom == "hiver":
        return (date(annee, 3, 1) - date(annee - 1, 12, 1)).days
    return (date(annee, 9, 1) - date(annee, 6, 1)).days


# Une saison incomplète fausserait la comparaison : on refuse de l'écrire.
manquantes = []
for nom in ("hiver", "ete"):
    for annee in ANNEES:
        attendu = jours_saison(nom, annee) * RELEVES_PAR_JOUR
        if nb_releves.get((nom, annee), 0) != attendu:
            manquantes.append(f"{nom} {annee} ({nb_releves.get((nom, annee), 0)}/{attendu} relevés)")
if manquantes:
    raise SystemExit(f"Saisons incomplètes : {manquantes}")

# --- 2. Consommation SDES (mensuelle) : somme des 3 mois de chaque saison, pour contrôle -----------------------------
# Brut : "01/12/2019; 244,9 ; 7,5 " (la température peut être vide, on ne lit que la consommation)
sdes = {}  # (saison, année) -> somme des mois
nb_mois_sdes = {}
for ligne in lire(BRUT_SDES):
    cols = [c.strip() for c in ligne.split(";")]
    if len(cols) < 2 or not cols[1]:
        continue
    jour, mois, annee = (int(x) for x in cols[0].split("/"))
    cle = saison(annee, mois)
    if cle is None or cle[1] not in ANNEES:
        continue
    sdes[cle] = sdes.get(cle, 0.0) + nombre(cols[1])
    nb_mois_sdes[cle] = nb_mois_sdes.get(cle, 0) + 1

# --- 3. Écriture : une ligne par saison, dans l'ordre chronologique (hiver N-1/N puis été N) -----------------------
sortie = ["annee,saison,consommation_twh,consommation_moyenne_mwh,sdes_consommation"]
for annee in ANNEES:
    for nom in ("hiver", "ete"):
        cle = (nom, annee)
        twh = somme_mw[cle] * HEURES_PAR_RELEVE / 1_000_000  # somme des relevés en MW -> TWh
        moyenne = somme_mw[cle] * HEURES_PAR_RELEVE * RELEVES_PAR_JOUR / nb_releves[cle]
        # SDES seulement si les 3 mois de la saison sont présents (sinon cellule vide)
        controle = f"{sdes[cle]:.1f}" if nb_mois_sdes.get(cle) == 3 else ""
        sortie.append(f"{annee},{nom},{twh:.6f},{moyenne:.1f},{controle}")
        sortie.append(f"{annee},{nom},{twh:.6f},{moyenne:.1f},{controle}")

PROPRE.parent.mkdir(parents=True, exist_ok=True)
PROPRE.write_text("\n".join(sortie) + "\n", encoding="utf-8")
print(f"{len(sortie) - 1} lignes écrites dans {PROPRE}")
