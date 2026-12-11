# Thèse 4 : La production d'électricité de la Nouvelle-Aquitaine s'est effondrée en 2022.

> 2026-12-09 16:09 - Création du fichier

## Cadrage de la thèse

> 2026-12-11 15:09 - Modifications

Cette thèse est consacrée à la baisse de production d'électricité de l'année 2022 en région Nouvelle-Aquitaine.

Cette baisse de production est dû à une chute de la production hydraulique et nucléaire, passées respectivement de 4.7 TWh et 36.7 Twh en 2021, à 3.1 TWh et 21.9 TWh en 2022, puis 4.4 TWh et 37.2 TWh en 2023, bien que la production solaire, elle, est augmentée de 3.8 à 4.8 puis 5.5 TWh en 2023. La baisse de production nucléaire est ce qui impacte le plus la chute de 2022.
L'énergie produite au total passe de 50.4 TWh en 2021, à 35.3 TWh en 2022 avant de remonter à 52.9 TWh en 2023, soit une chute de 15.1 TWh, soit une diminution d'environ 30% de la production habituelle.

Les critère exploitable que l'on va utilisé seront la production d'électricité (toutes les filières), les dates et la région.

## Sélectionner les données appropriées

> 2026-12-11 11:17 - Modifications

Pour répondre à cette thèse, la [base de données de production](../datas/raw/data-source-2-donnees-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmet directement les données nécessaires par mois pour la région Nouvelle-Aquitaine sur les 12 dernières années.

Pour comparer précisément la période de production 2022, nous utiliseront les données de 2020, 2021 et 2023 sur chaque filière.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un Barplot pour avoir une visualisation claire et précise des données car cela semble être la meilleure solution avec des deux couleurs différentes pour les années, en abscisse apparaitrons les mois et en ordonnées les taux de productions en TWh.

Nous avons choisi le barplot plutôt que l'histogramme car ce dernier couvre généralement une seule donnée alors que nous devons en mettre plusieurs, et visuellement, le barplot est plus simple pour des comparaisons.

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance à 95%. Le taux de production d'énergie en 2022 a chuté de

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser.

Pour les interactions, un survol de la souris pour voir les détails précis de la production et période sélectionée, ainsi qu'un filtre sur les filières afin de pouvoir comparer la production selon la filière sélectionnée (nucléaire, solaire, etc...).

## Confronter le pronostic aux résultats

> 2026-12-11 13:05

Après avoir constaté le résultat, nous avons pu remarquer que sur 2021, 2022, 2023, il y a une baisse de janvier 2022 à janvier 2023 dû principalement à l'énergie nucléaire, donc la thèse est bien confirmé.    