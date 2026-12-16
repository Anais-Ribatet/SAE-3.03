# Thèse 3 : Plus il fait froid, plus la consommation d'électricité de la région augmente.

> 2026-12-15 13:03 - Création du fichier

## Cadrage de la thèse

Cette thèse est consacrée au lien entre la température extérieure et la consommation d'électricité en région Nouvelle-Aquitaine.

Elle contient une affirmation à vérifier : quand la température baisse, la consommation d'électricité de la région augmente.

Nous travaillons sur **l'année 2025** car c'est la dernière année complète en données définitives. 2026 est écartée (données incomplètes).

Les critères exploitables que l'on va utiliser seront la température moyenne, la consommation d'électricité moyenne de la région, les dates et la région.

## Sélectionner les données appropriées


Pour répondre à cette thèse, deux bases de données seront croisées par la **date** :

Les températures viennent de la [base de données Météo-France](../docs/datas/raw/data-source-3.csv) de la [source 3](../sources/source-3.md) : température moyenne quotidienne (`TM`, en °C) relevée dans 17 stations. Nous faisons la **moyenne des stations pour chaque jour** afin d'obtenir une seule température ;
La consommation vient de la [base de données éCO2mix](../docs/datas/raw/data-source-4.csv) de la [source 4](../sources/source-4.md) : consommation de la région Nouvelle-Aquitaine toutes les demi-heures (MW). Pour obtenir la consommation d'un jour, on additionne ses 48 relevés puis on convertit en énergie pour obtenir des **TWh**.

Les données Météo-France sont préférées à la partie températures de la [base de données SDES](../docs/datas/raw/data-source-1.csv) de la [source 1](../sources/source-1.md) car cette dernière est **mensuelle** et s'arrête en décembre 2022 : elle ne permet ni un point par jour, ni de couvrir 2025. Elle servira de **contrôle** de l'ordre de grandeur sur 2019-2022 (une température mensuelle basse doit correspondre à une consommation mensuelle haute).

**Période :** Année 2025. Les données Météo-France vont jusqu'en décembre 2026 mais la consommation définitive s'arrête fin 2025 : seule cette année est commune aux deux bases.

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un **Scatter plot** pour montrer le lien de causalité entre la température et la consommation d'électricité. En abscisse on met les **températures en °C**, en ordonnée, la **consommation en TWh**, sur l'année 2025.

Nous avons choisi le scatter plot car il est le graphique adapté pour montrer la **relation de corrélation entre deux variables**.

## Pronostiquer le verdict

Cette thèse est confirmée avec un degré de confiance à 90 %. Il est logique que plus il fait froid, plus on utilise de chauffage électrique, donc plus la consommation augmente. Toute fois la consommation dépend aussi d'autres facteurs que la température (jour de semaine ou férié, etc).

## Décider des choix techniques

Le script de traitement des données sera écrit en **Python**.

Pour réaliser le graphique, la bibliothèque **D3.js** sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser : elle permet de dessiner le nuage de points, la droite de tendance et les axes sur mesure.

Pour les interactions, un survol de la souris pour voir le détail précis (température, consommation).

## Confronter le pronostic aux résultats

> 2026-12-16 10:52 - modification

Le pronostic est confirmé. Les jours où la température est **inférieur à 5°C**, la consommation est **en moyenne à 150 GWh**, entre **15°C et 20°C** la température stagne à **90°C**, tandis que les jours où la température est **supérieure à 25°C**, la consommation est **en moyenne à 100GWh**. Elle est toujours aussi haute car en forte chaleur les gens vont allumés leurs climatisations, ce qui augmente la consommation.


**Écart avec le pronostic :** Le fait que plus il fait froid, plus la consommation de l'électricté augmente est vrai. **Mais** la seule relation avec la température sans tenir compte d'autres facteurs ne peut expliquer le taux de consommation.
