# SAÉ 3.DWeb-DI.03 — Visualisations de données pour le web

> BUT2 MMI · parcours Développement Web et Dispositifs Interactifs (DWDI) · 2026-2027
> Durée : 10 jours ouvrés · Équipe de 2

**Récit de données en ligne :** https://github.com/Anais-Ribatet/SAE-3.03

---

## 1. Présentation du projet

Ce dépôt contient notre travail pour la SAÉ *« Concevoir des visualisations de données pour le web et une application interactive »*.

Nous recevons **5 thèses** sur un territoire (Limoges / Nouvelle-Aquitaine). Pour chacune, nous devons établir, **données à l'appui**, si elle est **confirmée, réfutée ou nuancée**, et le démontrer avec des **visualisations interactives**.

Principes directeurs :

- Une visualisation est une **pièce à conviction** : elle répond à une question précise, et son type, son échelle et ses filtres sont choisis pour ce qu'elle doit démontrer.
- **Honnêteté graphique** avant tout : pas d'axe tronqué pour grossir un écart, pas d'échelle choisie pour l'aplatir, pas de période retenue parce qu'elle arrange la thèse.
- Réfuter une thèse est un résultat aussi valable que la confirmer : ce qui compte, c'est la rigueur de la démonstration.

## 2. L'équipe

| Membre | GitHub |
| ------ | ------ |
| Anaïs Ribatet | anais-ribatet |
| Matthieu Pagès | 1MattP |

> Les deux membres doivent pouvoir expliquer l'ensemble du projet. La contribution de chacun se lit dans l'historique Git.

## 3. Paquet et thèses traitées

**Paquet :** Énergie

Au moins 4 thèses sur 5 doivent être traitées. Renoncer à une thèse est possible, à condition de le justifier dans son journal.

| N° | Thèse | Statut | Verdict | Journal |
| -- | ----- | ------ | ------- | ------- |
| 1 | La Nouvelle-Aquitaine exporte de l'électricité grâce à ses énergies renouvelables. | `<à faire / en cours / terminée / écartée>` | `<confirmée / réfutée / nuancée>` | [`decisions/these-1.md`](decisions/these-1.md) |
| 2 | Plus il fait chaud, plus l'air de Limoges est pollué. | | | [`decisions/these-2.md`](decisions/these-2.md) |
| 3 | La Vienne coule beaucoup plus fort en hiver qu'en été à Limoges. | | | [`decisions/these-3.md`](decisions/these-3.md) |
| 4 | Les crues de la Vienne à Limoges sont de plus en plus fréquentes. | | | [`decisions/these-4.md`](decisions/these-4.md) |
| 5 | Après une forte pluie à Limoges, la Vienne atteint son plus haut niveau dès
le lendemain | | | [`decisions/these-5.md`](decisions/these-5.md) |

## 4. Structure du dépôt

```text
.
├── README.md              Ce fichier
├── SOURCES.md             Une fiche par source de données retenue
├── BILAN.md               Bilan de prédiction (une page)
├── decisions/
│   ├── DECISIONS.md       Index + décisions communes (classement, choix transverses)
│   ├── these-1.md         Journal de décisions de la thèse 1
│   ├── ...
│   └── these-5.md         (une thèse écartée y consigne sa justification)
├── data/
│   ├── raw/               Fichiers bruts téléchargés (non modifiés)
│   └── processed/         Données produites par les scripts, utilisées par les visualisations
├── scripts/               Scripts de préparation des données (reproductibles)
└── site/                  Récit de données interactif (code du site)
```

> La structure exacte est à adapter à la stack choisie par l'équipe.

## 5. Livrables

1. **Le récit de données interactif**, mis en ligne sur un hébergement statique. Pour chaque thèse : la question, les sources, les preuves visualisées, les objections et limites, le verdict. Il se termine par la section **IAgraphie**.
2. **Les scripts de préparation des données**, reproductibles : on part des fichiers bruts et on produit les données utilisées par les visualisations.
3. **`SOURCES.md`** et **les journaux de décisions** (`decisions/`), tenus à jour pendant tout le projet.
4. **Un bilan de prédiction** (une page) : nos projections (classement des thèses par difficulté, résultat attendu de chaque démonstration) comparées à la réalité, avec l'explication des écarts.

## 6. Exigences techniques

- Au moins **deux visualisations sur mesure** (D3, Canvas ou SVG) ; les autres peuvent utiliser une bibliothèque de graphiques.
- Au moins **une interaction qui sert la démonstration** (filtre, changement de période ou de seuil, survol détaillé, vues liées).
- **Honnêteté graphique** : axes non tronqués sans justification, échelles comparables entre graphiques comparés, période choisie justifiée, unités et sources indiquées sur chaque graphique.
- **Accessibilité** : palette lisible par les personnes daltoniennes, navigation au clavier, alternative textuelle pour chaque visualisation.
- **Responsive** : affichage correct sur ordinateur et sur mobile.

## 7. Méthode de travail

### Fiche source et journal de décisions

- Chaque source retenue a une fiche dans [`SOURCES.md`](SOURCES.md) : thèse(s) concernée(s), producteur et lien, couverture, granularité, format et accès, licence, limites repérées, raison du choix.
- Chaque thèse a son journal dans [`decisions/`](decisions/). Chaque entrée est **numérotée, horodatée (date et heure) et écrite avant sa mise en œuvre**. Le journal suit six étapes :
  1. Cadrer la thèse (espace, temps) et identifier des critères pour la trancher.
  2. Sélectionner et justifier les données.
  3. Arbitrer entre les visualisations possibles.
  4. Pronostiquer le verdict et le degré de confiance.
  5. Décider des choix techniques (stack, librairies).
  6. Après exécution, confronter le pronostic aux résultats.

### Revues de thèse

Aucune thèse n'est exécutée sans le **feu vert de l'enseignant** après une revue d'au moins 15 minutes sur les étapes 1 à 5 du journal. Toute modification du plan est consignée dans le journal et présentée à la revue suivante.

### Convention de commits

L'entrée du journal de décisions **précède** le commit qui l'applique.

`<à compléter : format des messages de commit, branches, etc.>`

### Déroulé

| Jours | Étape |
| ----- | ----- |
| J1 | Lancement, recherche des sources |
| J2 | Fiches sources, classement argumenté des thèses, **revue 1** (validation des sources) |
| J3 – J8 | Production : cycle par thèse (analyse → revue → feu vert → exécution → confrontation) |
| J9 | Finalisation : mise en ligne, accessibilité, bilan des pronostics |
| J10 | Restitutions |

## 8. Usage de l'IA

L'usage de l'IA est autorisé à toutes les étapes, mais **les décisions sont prises par l'équipe, et l'équipe sait les défendre**. Toute décision structurante (source, seuil, traitement des valeurs aberrantes, type de graphique, verdict) est consignée dans le journal avant d'être mise en œuvre.

Le projet applique la charte de bon usage de l'IA de l'Université de Limoges. Chaque usage est documenté dans la section **IAgraphie** du récit (outil et version, nature de l'apport, prompt principal), avec une citation APA de chaque outil.

Pictogrammes utilisés pour signaler le degré d'intervention de l'IA :

| Pictogramme | Signification |
| ----------- | ------------- |
| **NIA** | Non-recours à l'IA |
| **AIA** | Aidé par l'IA |
| **GIA** | Généré par l'IA |

## 9. Installation et reproduction

`<à compléter une fois la stack choisie>`

```bash
# 1. Cloner le dépôt
git clone <url-du-depot>
cd <nom-du-depot>

# 2. Installer les dépendances
# ...

# 3. Reproduire la préparation des données (à partir de data/raw/)
# ...

# 4. Lancer le site en local
# ...
```

## 10. Stack technique

`<à compléter : langages, librairies de visualisation, outils de traitement des données, hébergement — chaque choix est justifié dans les journaux de décisions>`

## 11. Sources de données et licences

Le détail de chaque source (producteur, date de téléchargement, licence, limites) est dans [`SOURCES.md`](SOURCES.md).

## 12. Références

- Anscombe, F. J. (1973). *Graphs in Statistical Analysis*. The American Statistician, 27(1), 17-21.
- Bertin, J. (1967). *Sémiologie graphique*. Paris : Mouton / Gauthier-Villars.
- Cairo, A. (2019). *How Charts Lie*. New York : W. W. Norton.
- Cleveland, W. S. et McGill, R. (1984). *Graphical Perception*. Journal of the American Statistical Association, 79, 531-554.
- Munzner, T. (2014). *Visualization Analysis and Design*. CRC Press.
- Tufte, E. R. (1983). *The Visual Display of Quantitative Information*. Cheshire : Graphics Press.

Pour choisir une visualisation : *Visual Vocabulary* (Financial Times), *From Data to Viz*, *The Data Visualisation Catalogue*.

## 13. Licence

`<à compléter : licence du code et des contenus>`
