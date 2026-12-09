# La production d'électricité de la Nouvelle-Aquitaine s'est effondrée en 2022.

> 2026-12-09 16:09

## Cadrage de la thèse


Cette thèse doit être consacrée à l'année 2022, pour mesurer l'ampleur de cette année, elle doit être mis en perspective avec l'année 2021.

L'analyse doit porter exclusivement sur la région nouvelle-aquitaine sur la production d'électricité.

Les critère exploitable que l'on va utilisé seront la production d'électricité (toutes les filières), la date et la région.

## Sélectionner les données appropriées

Pour répondre à cette thèse la source [RTE](../sources/donnees/source-2-donnees-prod.csv) est utilisé car elle nous transmet directement les données de production par mois pour la région d'une durée de 12ans. En complément, la source [éco2mix](../sources/source-4.md) sera utilisé.

Les données sélectionées seront la période 2021 - 2022 pour effectuer la comparaison

## Arbitrer entre les différentes visualisations possibles

 Nous partirons sur un Barplot pour avoir une visualisation claire et précise des données car cela semble être la meilleure solution avec des deux couleurs différentes pour les années, en abscisse apparaitrons les mois et en ordonnées les taux de productions en TWh.

Nous avons choisi le Barplot plutôt que l'histogramme car celui-ci couvre seulement une données alors que nous devons en mettre plusieurs

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance haut

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisé car elle est la plus polyvalente au regarde de ce que l'on souhaite réaliser.

Pour les interactions, un survol de la souris pour voir les détails précis  de la production et période sélectioné ainsi que un filtre sur les filières afin de pouvoir constater la production selon la filière sélectionner (nucléaire, solair, etc...).


## Confronter le pronostic aux résultats