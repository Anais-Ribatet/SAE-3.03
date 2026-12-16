# Thèse 5 : La production solaire a explosé en Nouvelle-Aquitaine depuis dix ans.

> 2026-12-11 13:07 - Création du fichier

## Cadrage de la thèse

> 2026-12-14 08:35 - Modification

Cette thèse est consacrée à l'évolution de la production d'électricité grâce à l'énergie solaire en région Nouvelle-Aquitaine sur les dix dernières années, de 2015 à 2025.

Au fil de ces dernières années, l'installation de panneaux solaires n'a cessé de croître, passant de seulement 38 panneaux installés en 2005, à plus de 200 000 en 2026.

Les critères exploitables que l'on va utiliser seront la production d'électricité de la filière solaire, le nombre de panneaux solaires installés sur la période 2015 - 2025, les dates et la région.

## Sélectionner les données appropriées

> 2026-12-14 08:48 - Modification

Pour répondre à cette thèse, la [base de données de production](../docs/datas/raw/data-source-2-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmet directement les données de production d'électricité nécessaires, par mois pour la région Nouvelle-Aquitaine sur la période de 2015 à 2025. Pour démontrer la raison de cette hausse, nous la comparerons au nombre de [parcs solaires installés](../docs/datas/raw/data-source-2-parcs.csv) sur cette période de cette même source, couplée avec le [nombre exact de panneaux solaires photovoltaïques](../docs/datas/raw/data-source-5.csv) installés pour plus de précisions.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un **Stacked Area Graph** pour avoir une visualisation de la **production d'énergie solaire en TWh** et le **nombre de panneaux solaires installés** avec deux différentes couleurs. En abscisse on placera les années, et en ordonnées, les valeurs sur une **échelle de 10 000 dont l'unité variera** selon la partie sélectionnée (TWh ou nombre de panneaux).

Nous avons choisi le stacked area comparé au line plot car les deux zones seront plus simples à comparer puisqu'elles seront directement superposées l'une à l'autre.

## Pronostiquer le verdict

> 2026-12-14 08:50 - Modification

Cette thèse est confirmée avec un degré de confiance à 99%. L'installation de panneaux solaires en Nouvelle-Aquitaine est passée de presque 49 000 (48 932) en mars 2015, à plus de 200 000 (203 573) en décembre 2025, multipliant la puissance des parcs d'environ 4 fois.

## Décider des choix techniques

> 2026-12-14 11:17 - Modification

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser. Le script de traitement des données sera écrit en Python.

Pour les interactions, un survol de la souris pour voir les détails précis de la production et de la période sélectionnée, ainsi qu'un filtre pour pouvoir comparer l'évolution sur les mois à l'échelle d'une année pour voir plus en détails la comparaison.

Comme nous avions la [base de données de production](../docs/datas/raw/data-source-2-prod.csv) et le [nombre exact de panneaux solaires photovoltaïques](../docs/datas/raw/data-source-5.csv), nous avons décidé de prendre les [parcs solaires installés](../docs/datas/raw/data-source-2-parcs.csv) pour servir de jointure aux deux bases.

## Confronter le pronostic aux résultats
 
> 2026-12-16 14:42 - Modification

Le pronostic est confirmé. La production totale passe de **1,8 TWh en 2015** à **7,5 TWh en 2025**, donc environ **×4**. Les panneaux passent de **51 313** à **203 573** en **fin d'année 2025**, ce qui donne environ **×4** aussi. Le nombre de panneaux installé a augmenté drastiquement à partir de 2022 : la guerre en Ukraine a fait flamber les prix de l'énergie, donc installer des panneaux solaire pour produire sa propre énergie est devenu plus rentable que l'acheter sur le réseau. De plus, les **aides publiques** et la **chute du prix** des panneaux ont encore accéléré les installations.

**Confirmé :** En dix ans, le parc solaire de Nouvelle-Aquitaine et sa production ont été multipliés par environ quatre, avec une accélération en 2022 grâce à la chute des prix de panneaux solaires et aux aides proposées par l'État. A partir de 2023, le nombre de panneaux installés dépasse la production solaire notamment à cause des délais de raccordement au réseau et de la variabilité de l'ensoleillement qui était plus faible en 2023.

**Écart avec le pronostic :** nous avions annoncé 99 % de confiance sur la confirmation. Elle est confirmée, le graphique 2015-2025 permet de le montrer.