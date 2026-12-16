# Thèse 1 : La Nouvelle-Aquitaine exporte de l'électricité grâce à ses énergies renouvelables.

> 2026-12-15 08:11 - Création du fichier

## Cadrage de la thèse

Cette thèse est consacrée à la part que les énergies renouvelables prennent dans l'exportation d'électricité de la région Nouvelle-Aquitaine. Elle contient deux affirmations à vérifier : 
- La région **exporte** de l'électricité, c'est-à-dire qu'elle en envoie plus vers les autres régions qu'elle n'en reçoit.
- Cette exportation est possible **grâce à ses énergies renouvelables** (solaire, éolien, hydraulique, bioénergies) et non grâce aux énergies non-renouvelable.

Pour répondre à la question de l'exportation, nous étudierons les **échanges physiques** comme différence entre les exportations et les importations.

Les critères exploitables que l'on va utiliser seront les échanges physiques d'électricité (export/import), la production par filière (renouvelable et non renouvelable), la consommation, les dates et la région.

## Sélectionner les données appropriées

> 2026-12-15 10:14 - Modifications

Pour répondre à cette thèse, la [base de données éCO2mix](../docs/datas/raw/data-source-4.csv) de la source [éCO2mix](../sources/source-4.md) sera utilisée, car c'est la seule qui contient dans un même fichier tout ce dont les deux affirmations ont besoin pour la région Nouvelle-Aquitaine, toutes les demi-heures : les **échanges physiques** (`Ech. physiques (MW)`) qui serviront à vérifier la véracité des résultats, la **consommation totale** (`Consommation (MW)`) et la **production totale** des **énergies non-renouvelables** (`Nucléaire`, `Thermique`), et des **énergie renouvelables** (`Eolien`, `Solaire`, `Hydraulique`, `Bioénergies`). Les données sont toutes « définitives » (227 904 relevés, de 2013 à 2025).

**Colonnes retenues :** `Date`, `Consommation (MW)`, `Ech. physiques (MW)` et les six colonnes de production. Les colonnes de taux (TCO, TCH), de stockage, de pompage et d'éolien terrestre sont écartées : elles ne répondent à aucune des deux affirmations.
Les `Ech. physiques (MW)` sont **négatives quand la région exporte** et positives quand elle importe.

**Séparation des filières :** nous regroupons le **renouvelable** (éolien + solaire + hydraulique + bioénergies) face au **non renouvelable** (nucléaire + thermique). Le thermique est classé en non renouvelable car la base ne distingue pas sa part fossile de sa part renouvelable.

**Période :** les **années complètes de 2018 à 2025** seront utilisées. 2026 est écartée car la base ne contient que les données définitives jusqu'à fin 2025. Cette période permet de ne pas conclure sur une seule année et 2022 est une année particulière (production nucléaire en chute, voir [thèse 4](./these-4.md)).

## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un **mix entre Line Chart et barplot**. 
- **Échange physique :** une ligne qui s'adapte au calcul production - consommation, et vérifiée avec les données d'échange d'éco2mix. Il y aura une ligne de référence à 0 : sous la ligne la région **importe**, au-dessus elle **exporte** ;
- **Production :** barplot divisé en 2, le **renouvelable** (éolien + solaire + hydraulique + bioénergies) et le **non renouvelable** (nucléaire + thermique) ;

## Pronostiquer le verdict

Cette thèse est réfutée avec un degré de confiance de 90 %. L'exportation de l'électricité n'est pas due à la production des énergies renouvelables, mais à la production d'énergie non-renouvelable, notamment le nucléaire.

## Décider des choix techniques

Pour réaliser le graphique, la bibliothèque **D3.js** sera utilisée car elle est une bibliothèque graphique prête à l'emploi : elle propose directement les courbes (line chart), ce qui est suffisant pour la visualisation que l'on souhaite réaliser et évite de tout dessiner à la main.

Pour les interactions, un survol de la souris permettra de voir la valeur précise, ainsi qu'un filtre pour sélectionner les énergies renouvelables et/ou non renouvelables, afin de comparer plus facilement la courbe.

## Confronter le pronostic aux résultats

> 2026-12-15 11:14

Le pronostic est confirmé. Le graphique démontre que la Nouvelle-Aquitaine est bien exportatrice, sauf 2022 ou elle a **importé 6,3 TWh** à cause de la **crise énergétique** et de l'**effort de sobriété**. Mais cette capacité à exporter l'énergie est surtout due aux **énergies non-renouvelables**.

**Réfutée :** l'exportation d'électricité n'est pas grâce aux énergies renouvelables **seule**. La production d'énergies **non-renouvelable**s, notamment du nucléaire, seule permet à peine d'exporter de l'énergie : **7.8TWh pouvant être exportés au total de 2018 à 2019**, **32TWh à importer au total pour 2020 à 2024**, **0.6TWh à importer en 2025**.
La production d'énergies **renouvelables** seule aurait nécessité une grosse quantité d'énergie à importer : entre **232.2TWh à importer au total de 2018 à 2025**.
C'est **l'addition** des 2 types de production d'énergie qui permet une marge assée grande pour l'exportation : **seulement 6.3TWh importés en 2022**.

**Écart avec le pronostic :** nous avions annoncé 90 % de confiance pour la réfuter. C'est confirmé, le graphique 2018-2025 permet de montrer clairement que la production des énergies renouvelable ne permet pas à elle seule d'exporter l'électricité.