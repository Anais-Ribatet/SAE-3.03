# Thèse 2 : En Nouvelle-Aquitaine, on consomme plus d'électricité en hiver qu'en été.

> 2026-12-14 13:07 - Création du fichier

## Cadrage de la thèse



Cette thèse est consacrée à la différence de consommation d'électricité entre l'hiver et l'été en région Nouvelle-Aquitaine.

Pour comparé les deux saisons à durée égale, nous définissons l'**hiver** comme les trois mois de décembre, janvier et février (décembre étant celui de l'année précédente) et l'**été** comme les trois mois de juin, juillet et août. Les deux saisons comptent donc chacune 3 mois, ce qui rend leurs moyennes directement comparables.

Les critères exploitables que l'on va utiliser seront la consommation brute d'électricité, les dates (le mois, pour reconnaître la saison) et la région.

## Sélectionner les données appropriées


Pour répondre à cette thèse, la [base de données éCO2mix](../datas/raw/data-source-4.csv) de la source [éCO2mix](../sources/source-4.md) sera utilisée car elle fournis la consommation de la région Nouvelle-Aquitaine toutes les demi-heures, de 2013 à 2025 en données définitives. Elle est additionné par mois (chaque relevé en MW représente une demi-heure, soit MW × 0,5 h) puis convertie en TWh. Pour vérifier que le résultat ne dépend pas de cette source, nous le confronterons à la [base de données SDES](../datas/raw/data-source-1.csv) de la source [SDES](../sources/source-1.md), une donné officiel de l'État sur la consommation d'énergie mensuelle de la région, qui s'arrête en décembre 2022

Nous utilisons les **saisons complètes de 2020 à 2025** : l'hiver 2020 correspond à décembre 2019, janvier et février 2020. 2026 est écartée car les données définitives s'arrêtent fin 2025. Cette période de cinq ans permet de vérifier que l'écart n'est pas dû à une année particulière.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un **Line Chart**. On sélectionnera la **moyenne des données de consommation d'électricité des hivers** (décembre, janvier, février) et **étés** (juin, juillet, août) chaque année. En abscisse on placera la période de consommation, et en ordonnée, le nombre de Watts consommés en **TWh**.

Nous avons choisi le line chart car il montre à la fois le niveau de chaque saison et son évolution année après année : l'écart entre les deux courbes se lit directement, sur une position (échelle commune), et on voit s'il se maintient ou non.


## Pronostiquer le verdict


Cette thèse est confirmée avec un degré de confiance à 99%.

## Décider des choix techniques


Pour réaliser le graphique, la bibliothèque **Chart.js** sera utilisée car elle est une bibliothèque graphique prête à l'emploi : elle propose directement les courbes (line chart) ce qui est suffisant pour la visualisation que l'on souhaite réaliser et évite de tout dessiner à la main.

Pour les interactions, un survol de la souris pour voir la valeur précise de chaque saisons et de l'année survolée, ainsi qu'un filtre pour afficher l'hiver, l'été, ou les deux saisons, afin de comparer plus facilement chaque courbe.

## Confronter le pronostic aux résultats


