# Thèse 4 : La production d'électricité de la Nouvelle-Aquitaine s'est effondrée en 2022.

> 2026-12-09 16:09 - Création du fichier

## Cadrage de la thèse

> 2026-12-11 15:09 - Modifications

Cette thèse est consacrée à la baisse de production d'électricité de l'année 2022 en région Nouvelle-Aquitaine.

Cette baisse de production est due à une chute de la production hydraulique et nucléaire, passées respectivement de 4,7 TWh et 36,7 TWh en 2021, à 3,1 TWh et 21,9 TWh en 2022, puis 4,4 TWh et 37,2 TWh en 2023, bien que la production solaire, elle, ait augmenté de 3,8 à 4,8 puis 5,5 TWh en 2023. La baisse de production nucléaire est ce qui impacte le plus la chute de 2022.
L'énergie produite au total passe de 50,4 TWh en 2021, à 35,3 TWh en 2022 avant de remonter à 52,9 TWh en 2023, soit une chute de 15,1 TWh, soit une diminution d'environ 30% de la production habituelle.

Les critères exploitables que l'on va utiliser seront la production d'électricité (toutes les filières), les dates et la région.

## Sélectionner les données appropriées

> 2026-12-11 11:17 - Modifications

Pour répondre à cette thèse, la [base de données de production](../docs/datas/raw/data-source-2-prod.csv) de la source [RTE](../sources/source-2.md) sera utilisée car elle nous transmet directement les données nécessaires par mois pour la région Nouvelle-Aquitaine sur les 12 dernières années.

> 2026-12-11 17:00 - Modification de la période

Pour situer 2022 dans une tendance, nous utilisons les **années complètes de 2018 à 2025** (12 mois chacune), sur chaque filière : quatre années de référence avant 2022 (2018-2021) et trois après (2023-2025). 2026 est écartée car incomplète (données jusqu'en août seulement), et 2014-2017 n'ont pas été retenues pour garder un graphique lisible. Cette période remplace l'ancien plan (2020, 2021 et 2023), trop court pour dire si 2022 est une rupture ou une variation habituelle.

## Arbitrer entre les différentes visualisations possibles

> 2026-12-11 17:00 - Modification du plan initial

Nous partons sur un **barplot empilé**, avec **une barre par année de 2018 à 2025** en abscisse et la production annuelle en TWh en ordonnée. Chaque barre est empilée par filière (nucléaire, hydraulique, éolien, solaire, thermique fossile, thermique renouvelable et déchets). Le bouton « Toutes Filières » affiche une barre unie par année avec son total.

Ce choix remplace le plan initial (une barre par mois, comparant 2021, 2022 et 2023 avec deux ou trois couleurs et des motifs hachurés), jugé illisible : 36 groupes de barres rendaient la comparaison difficile. Avec une barre par année, la chute de 2022 se voit directement, sur une position (échelle commune) plutôt que sur des motifs.

**Échelle verticale fixe :** l'axe va de 0 à 60 TWh, quel que soit le filtre. Alternative écartée : une échelle qui s'adapte à la pile affichée, car elle grossirait artificiellement une filière isolée et empêcherait de comparer les hauteurs d'un filtre à l'autre. Limite acceptée : les petites filières (thermique fossile, 0,5 à 1 TWh) donnent des barres très basses.

**Filière « Autre » retirée :** valeur d'environ 0,0001 TWh par an, invisible sur le graphique (voir DECISIONS.md, 2026-12-11 16:33).

Nous avons choisi le barplot plutôt que l'histogramme car ce dernier couvre généralement une seule donnée alors que nous devons en mettre plusieurs, et visuellement, le barplot est plus simple pour des comparaisons.

## Pronostiquer le verdict

Cette thèse est nuancée avec un degré de confiance à 95%. Le taux de production d'énergie en 2022 a chuté **d'environ 30%**, ce qui n'est pas assez pour parler «d'effondrement ».

## Décider des choix techniques

Pour réaliser le graphique, la librairie D3.js sera utilisée car elle est la plus polyvalente au regard de ce que l'on souhaite réaliser.

Pour les interactions, un survol de la souris pour voir les détails précis de la production et de la période sélectionnée, ainsi qu'un filtre sur les filières afin de pouvoir comparer la production selon la filière sélectionnée (nucléaire, solaire, etc.).

## Confronter le pronostic aux résultats

> 2026-12-16 11:00 - modicatio,

Le pronostic est confirmé. La production totale passe de 50,4 TWh en 2021 à 35,3 TWh en 2022, soit −15,1 TWh (−30 %). Par rapport à la moyenne 2018-2021 (54,3 TWh), la baisse est d'environ −35 %. Le nucléaire explique presque tout (36,7 → 21,9 TWh, −14,8 TWh) car cette baisse s'explique par l'arrêt d'une partie des réacteurs du parc français en 2022 : des fissures dues à la corrosion sous contrainte ont été découvertes sur des tuyauteries de sécurité (à la centrale de Civaux, en Nouvelle-Aquitaine, fin 2021), ce qui a imposé des contrôles et des réparations, en plus de maintenances reportées par la crise du Covid-19. L'hydraulique ajoute −1,6 TWh (4,7 → 3,1 TWh), et le solaire (+1,0 TWh) ne compense qu'une très petite part.

**Nuancée :** la baisse n'est pas durable. La production remonte à 52,9 TWh dès 2023, puis 55,6 TWh en 2024 et 59,0 TWh en 2025. « S'est effondrée en 2022 » est exact pour cette année. Verdict retenu : **nuancée**.


**Écart avec le pronostic :** nous avions annoncé 95 % de confiance sur la nuance. Elle est confirmée, le graphique 2018-2025 permet de le montrer, ce que le plan initial (2020, 2021, 2023) ne permettait pas assez.