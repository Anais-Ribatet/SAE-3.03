# Thèse 5 : La production solaire a explosé en Nouvelle-Aquitaine depuis dix ans.

> 2026-12-11 13:07 - Création du fichier

## Cadrage de la thèse


Cette thèse est consacrée à l'évolution de la production d'électricité solaire en région Nouvelle-Aquitaine sur les dix dernières années.



Les critères exploitables que l'on va utiliser seront la production d'électricité de la filière solaire, le nombre de panneaux solaires installés, les dates et la région.



## Sélectionner les données appropriées


Pour répondre à cette thèse, la [base de données de production](../datas/raw/data-source-2-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmets directement les données nécessaires par mois pour la région Nouvelle-Aquitaine sur les 12 derniers années, dont la filière solaire. Le fichier [parcs installés](../datas/raw/data-source-2-parcs.csv) de cette même source permettra de suivre l'évolution du parc solaire.
 
Pour le nombre de panneaux solaires installé, nous utiliserons la [base de données Enedis](../datas/raw/data-source-3.csv) de la [source 3](../sources/source-3.md), qui donne le nombre de sites photovoltaïques et l'énergie produite par commune de 2011 à 2016. Comme elle s'arrête en 2016, elle sera complétée par les données annuelles par filière de 2008 à 2025 d'[Odré](../datas/raw/data-source-6.csv) ([source 6](../sources/source-6.md)).
 
Pour mesurer l'évolution, nous utiliserons les données de la filière solaire sur les 10 dernières années, regroupées par année et converties dans une même unité.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un Stacked Area Graph pour avoir une visualisation de la production d'énergie solaire en MW et le nombre de panneaux solaires installés avec deux différentes couleurs. En abscisse on placera les années, et en ordonnées, les valeurs par sur une échelle de 10 000 dont l'unité varira selon la partie sélectionnée (MW ou nombre de panneaux).

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance à 950%.

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser. Les scripts de traitement des données seront écrits en Python.



## Confronter le pronostic aux résultats

