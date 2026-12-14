> 2026-12-08 08:58

# Classement des thèses

1. Thèse 4 : Informations comparatives 2021 et 2022
2. Thèse 5 : Tableau d'évolution sur les 10 dernières années
3. Thèse 2 : Informations + tableau et graphe clair et explicite
4. Thèse 3 : Informations + tableau et graphe clair et explicite
5. Thèse 1 : Peu d'informations trouvées = principalement du calcul :
    - Total Energie Produite = solaire + éolien + hydraulique + bioénergies + nucléaire
    - Reste = Total Energie Produite - Total Consomation

> 2026-12-08 15:16

Thèse écartée : Thèse 1 = Peu de données sur l'exportation d'électricité. Calcul pour supposer l'énergie pouvant être exportée de Nouvelle-Aquitaine mais ça ne sera pas assé fiable car on peut produire de l'énergie pour l'exportation ou alors conserver l'énergie produite en réserve de secours.

> 2026-12-09 09:49

# Choix visualisations

**Thèse 4 :** Nous partirons sur un Barplot pour avoir une visualisation claire et précise des données car cela semble être la meilleure solution avec des deux couleurs différentes pour les années, en abscisse apparaitrons les mois et en ordonnées les taux de productions en TWh.

**Thèse 5 :** Nous partirons sur un Stacked Area Graph pour avoir une visualisation de la production d'énergie solaire en MW et le nombre de panneaux solaires installés avec deux différentes couleurs. En abscisse on placera les années, et en ordonnées, les valeurs par sur une échelle de 10 000 dont l'unité varira selon la partie sélectionnée (MW ou nombre de panneaux).

**Thèse 2 :** Nous partirons sur un Line Chart. On sélectionnera la moyenne des données de consommation d'électricité des hivers (décembre, janvier, février) et étés (juin, juillet, août) chaque année. En abscisse on placera la période de consommation, et en ordonnée, le nombre de Watts consommés en TWh.

**Thèse 3 :** Nous partirons sur un Scatter plot pour montrer le lien de causalité entre la température et la consommation d'électricité. En abscisse on met les températures en °C, en ordonnée, la consommation en TWh, sur l'année 2025.

**Thèse 1 :** Nous partirons sur un Pie Chart divisé en 3 part : 1 production totale + 1 consommation totale + 1 exportation.

> 2026-12-10 14:35

# Choix techniques

Languages des scripts : Python car c'est le langage le plus utilisé pour les scripts
Languages des visualisations : javascript (D3.js)

> 2026-12-10 15:55

## Thèse 4

**Filtres :** 8 filtres. À chaque filtre est associée une couleur (ex : bleu = Hydraulique). Les filtres seront des boutons de sélections. Le filtre "Toutes Filières" sélectionne tout. Les filières sélectionnées seront empilées les unes sur les autres.

> 2026-12-11 11:27

Finalement, on a les données nécessaires concernant l'exportation de la thèse 1 dans la [source 4](../sources/source-4.md). On peut donc théoriquement toutes les réaliser donc pour l'instant, on ne sait pas qu'elle thèse écarter.

# Reclassement des thèses :

1. Thèse 4 : Informations comparatives 2021 et 2022
2. Thèse 5 : Tableau d'évolution sur les 10 dernières années
3. Thèse 2 : Informations + tableau et graphe clair et explicite
4. Thèse 1 : Données d'exportations et importations
5. Thèse 3 : Informations sur les températures

> 2026-12-11 15:00

En rédigeant le fichier de la [thèse 5](./these-5.md), on a décidé de supprimer les sources et bases de données d'Enedis et Odré car elles étaient moins complètes que celles de [RTE](../sources/source-2.md)

> 2026-12-11 16:12

On change la mise en forme du graphique car comparer chaque mois sur 3 années rendait la lecture compliquée et illisible. On a décidé de mettre l'échelle sur l'abscisse en année de 2018 à 2025.

> 2026-12-11 16:33

Décision d'enlever les données de la filière autre car les valeurs sont trop petite pour êtres visible sur l'échelle du graphique.

> 2026-12-14 10:03

On a décidé de transformer le fichier html en template réutilisable pour éviter d'avoir à réécrire à chaque fois la même structure.

> 2026-12-14 14:29

Sur le plan initial de la thèse n°2, on faisait une moyenne de la consommation d'énergie sur les période d'hivers et d'étés. À la place, on a décidé d'additionner les données de consommation pour calculer le total exact sur les hivers et étés d'une période de 5-6ans.