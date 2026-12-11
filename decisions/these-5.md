# Thèse 5 : La production solaire a explosé en Nouvelle-Aquitaine depuis dix ans.

> 2026-12-11 13:07 - Création du fichier

## Cadrage de la thèse

Cette thèse est consacrée à l'évolution de la production d'électricité grace à l'énergie solaire en région Nouvelle-Aquitaine sur les dix dernières années, de 2015 à 2025.

Les critères exploitables que l'on va utiliser seront la production d'électricité de la filière solaire, le nombre de panneaux solaires installés depuis 2015, les dates et la région.

## Sélectionner les données appropriées

Pour répondre à cette thèse, la [base de données de production](../datas/raw/data-source-2-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmet directement les données de production d'électricté nécessaires, par mois pour la région Nouvelle-Aquitaine de 2014 à 2026. Pour en expliquer la raison de cette hausse, nous la comparerons au nombre de [parcs solaires installés](../datas/raw/data-source-2-parcs.csv) depuis 2014 de cette même source.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un Stacked Area Graph pour avoir une visualisation de la production d'énergie solaire en TWh et le nombre de panneaux solaires installés avec deux différentes couleurs. En abscisse on placera les années, et en ordonnées, les valeurs par sur une échelle de 10 000 dont l'unité varira selon la partie sélectionnée (TWh ou nombre de panneaux).

Nous avons choisi le stacked area comparé au line plot car les deux zones seront plus simple à comparer puisqu'elles seront directement superposées l'une à l'autre.

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance à 95%.

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser. Le script de traitement des données sera écrit en Python.

Pour les interactions, un survol de la souris pour voir les détails précis de la production et période sélectionée, ainsi qu'un filtre pour pouvoir comparer l'évolution sur les mois à l'échelle d'une année pour voir plus en détails la comparaison.

## Confronter le pronostic aux résultats

