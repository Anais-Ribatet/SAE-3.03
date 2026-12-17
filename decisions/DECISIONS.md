# Index

1. [Thèse 1](./these-1.md) : La Nouvelle-Aquitaine exporte-t-elle de l'électricité grâce à ses énergies renouvelables ?
2. [Thèse 2](./these-2.md) : En Nouvelle-Aquitaine, consomme-t-on plus d'électricité en hiver qu'en été ?
3. [Thèse 3](./these-3.md) : Plus il fait froid, plus la consommation d'électricité de la région augmente-t-elle ?
4. [Thèse 4](./these-4.md) : La production d'électricité de la Nouvelle-Aquitaine s'est-elle effondrée en 2022 ?
5. [Thèse 5](./these-5.md) : La production solaire a-t-elle explosé en Nouvelle-Aquitaine depuis dix ans ?

# Classement des thèses

> 2026-12-08 08:58

1. Thèse 4 : Informations comparatives 2021 et 2022
2. Thèse 5 : Tableau d'évolution sur les 10 dernières années
3. Thèse 2 : Informations + tableau et graphe clair et explicite
4. Thèse 3 : Informations + tableau et graphe clair et explicite
5. Thèse 1 : Peu d'informations trouvées = principalement du calcul :
    - Total Énergie Produite = solaire + éolien + hydraulique + bioénergies + nucléaire
    - Reste = Total Énergie Produite - Total Consommation

> 2026-12-08 15:16

Thèse écartée : Thèse 1 = Peu de données sur l'exportation d'électricité. Calcul pour supposer l'énergie pouvant être exportée de Nouvelle-Aquitaine mais ça ne sera pas assez fiable car on peut produire de l'énergie pour l'exportation ou alors conserver l'énergie produite en réserve de secours.

# Choix visualisations

> 2026-12-09 09:49

**Thèse 4 :** Nous partirons sur un Barplot pour avoir une visualisation claire et précise des données car cela semble être la meilleure solution avec deux couleurs différentes pour les années, en abscisse apparaîtront les mois et en ordonnées les taux de production en TWh.

**Thèse 5 :** Nous partirons sur un Stacked Area Graph pour avoir une visualisation de la production d'énergie solaire en TWh et le nombre de panneaux solaires installés avec deux différentes couleurs. En abscisse on placera les années, et en ordonnées, les valeurs sur une échelle de 10 000 dont l'unité variera selon la partie sélectionnée (TWh ou nombre de panneaux).

**Thèse 2 :** Nous partirons sur un Line Chart. On sélectionnera la moyenne des données de consommation d'électricité des hivers (décembre, janvier, février) et étés (juin, juillet, août) chaque année. En abscisse on placera la période de consommation, et en ordonnée, le nombre de Watts consommés en TWh.

**Thèse 3 :** Nous partirons sur un Scatter plot pour montrer le lien de causalité entre la température et la consommation d'électricité. En abscisse on met les températures en °C, en ordonnée, la consommation en TWh, sur l'année 2025.

**Thèse 1 :** Nous partirons sur un Pie Chart divisé en 3 parts : 1 production totale + 1 consommation totale + 1 exportation.

# Choix techniques

> 2026-12-10 14:35

Langages des scripts : Python car c'est le langage le plus utilisé pour les scripts
Langages des visualisations : JavaScript (D3.js)

## Thèse 4

> 2026-12-10 15:55

**Filtres :** 8 filtres. À chaque filtre est associée une couleur (ex : bleu = Hydraulique). Les filtres seront des boutons de sélection. Le filtre « Toutes Filières » sélectionne tout. Les filières sélectionnées seront empilées les unes sur les autres.

### Reclassement des thèses :

> 2026-12-11 11:27

Finalement, on a les données nécessaires concernant l'exportation de la thèse 1 dans la [source 4](../sources/source-4.md). On peut donc théoriquement toutes les réaliser donc pour l'instant, on ne sait pas quelle thèse écarter.

1. Thèse 4 : Informations comparatives 2021 et 2022
2. Thèse 5 : Tableau d'évolution sur les 10 dernières années
3. Thèse 2 : Informations + tableau et graphe clair et explicite
4. Thèse 1 : Données d'exportations et importations
5. Thèse 3 : Informations sur les températures

## Thèse 5

> 2026-12-11 15:00

En rédigeant le fichier de la [thèse 5](./these-5.md), on a décidé de supprimer les sources et bases de données d'Enedis et Odré car elles étaient moins complètes que celles de [RTE](../sources/source-2.md)

## Thèse 4

> 2026-12-11 16:12

On change la mise en forme du graphique car comparer chaque mois sur 3 années rendait la lecture compliquée et illisible. On a décidé de mettre l'échelle sur l'abscisse en année de 2018 à 2025.

> 2026-12-11 16:33

Décision d'enlever les données de la filière autre car les valeurs sont trop petites pour être visibles sur l'échelle du graphique.

## Structure

> 2026-12-14 10:03

On a décidé de transformer le fichier HTML en template réutilisable pour éviter d'avoir à réécrire à chaque fois la même structure.

## Thèse 2

> 2026-12-14 14:29

Sur le plan initial de la thèse n°2, on faisait une moyenne de la consommation d'énergie sur les périodes d'hivers et d'étés. À la place, on a décidé d'additionner les données de consommation pour calculer le total exact sur les hivers et étés d'une période de 5 ans.

## Thèse 1

> 2026-12-15 09:46

Modification du choix du graphique : On partait sur un camembert (Pie chart) à l'origine car on pensait uniquement calculer le total d'energie produite moins le total d'énergie consommée pour en déduire le reste qui pourrait être exporté. Au final, on opte plutôt pour un **mix entre le line chart et le barplot**. Le **taux d'échange physique** sera représenté par une ligne qui dépend du résultat de **l'énergie produite totale moins la consommation totale**. La justesse de ce résultat sera vérifié grâce aux données de **l'échange physique [de la base de donnée d'éco2mix](../docs/datas/raw/data-source-4.csv)**. Dans l'énergie produite, on distingue 2 catégories représentées  dans un barplot : les **énergies renouvelables** et les **énergies non-renouvelables**. Si on sélectionne uniquement renouvelable, la ligne d'échange doit **s'adapter au nouveau résultat** (énergie renouvelable produite totale moins consommation totale), et idem pour les énergies non-renouvelable.
