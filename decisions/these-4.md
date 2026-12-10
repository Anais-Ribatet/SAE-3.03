# Thèse 4 : La production d'électricité de la Nouvelle-Aquitaine s'est effondrée en 2022.

> 2026-12-09 16:09

## Cadrage de la thèse

Cette thèse doit être consacrée à l'année 2022, pour mesurer l'ampleur de cette année, elle doit être mis en perspective avec l'année 2021.

L'analyse doit porter exclusivement sur la région nouvelle-aquitaine sur la production d'électricité.

Les critère exploitable que l'on va utilisé seront la production d'électricité (toutes les filières), la date et la région.

## Sélectionner les données appropriées

Pour répondre à cette thèse, la [base de données de production](../sources/donnees/source-2-donnees-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmet directement les données nécessaires par mois pour la région Nouvelle-Aquitaine sur les 12 dernières années. En complément, les données de production de la source [éco2mix](../sources/source-4.md) converties en TWh pourraient être utilisées.

Les données sélectionées seront la période de production 2021-2022 sur chaque filière pour effectuer la comparaison avec le plus de précision.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un Barplot pour avoir une visualisation claire et précise des données car cela semble être la meilleure solution avec des deux couleurs différentes pour les années, en abscisse apparaitrons les mois et en ordonnées les taux de productions en TWh.

Nous avons choisi le barplot plutôt que l'histogramme car ce dernier couvre généralement une seule donnée alors que nous devons en mettre plusieurs, et visuellement, le barplot est plus simple pour des comparaisons.

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance à 95%.

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser.

Pour les interactions, un survol de la souris pour voir les détails précis de la production et période sélectionée, ainsi qu'un filtre sur les filières afin de pouvoir comparer la production selon la filière sélectionnée (nucléaire, solaire, etc...).


## Confronter le pronostic aux résultats