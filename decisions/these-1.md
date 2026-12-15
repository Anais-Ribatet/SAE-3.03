# Thèse 1 : La Nouvelle-Aquitaine exporte de l'électricité grâce à ses énergies renouvelables.

> 2026-12-15 08:11 - Création du fichier

## Cadrage de la thèse


Cette thèse est consacrée à l'exportation d'électricit  é de la région Nouvelle-Aquitaine et à la part que les énergies renouvelables y prennent. Elle contient deux affirmations à vérifier séparément : 

la région **exporte** de l'électricité, c'est-à-dire qu'elle en envoie plus vers les autres régions qu'elle n'en reçoit, et cet possibilité est dû grâce à ses **énergies renouvelables** (solaire, éolien, hydraulique, bioénergies) et non à une autre filière, comme le nucléaire.

Pour répondre à la question de l'exportation nous étudirons les **échanges physique** comme différnce entre les exportations et l'importations

Les critères exploitables que l'on va utiliser seront les échanges physiques d'électricité (export/import), la production par filière (renouvelable et non renouvelable), la consommation, les dates et la région.



## Sélectionner les données appropriées


Pour répondre à cette thèse, la [base de données éCO2mix](../docs/datas/raw/data-source-4.csv) de la source [éCO2mix](../sources/source-4.md) sera utilisée, car c'est la seule qui contient dans un même fichier tout ce dont les deux affirmations ont besoin pour la région Nouvelle-Aquitaine, toutes les demi-heures : les **échanges physiques** (`Ech. physiques (MW)`), la **consommation** (`Consommation (MW)`) et la **production par filière** (`Nucléaire`, `Thermique`, `Eolien`, `Solaire`, `Hydraulique`, `Bioénergies`). Les données sont toutes « définitives » (227 904 relevés, de 2013 à 2025).

**Colonnes retenues :** `Date`, `Consommation (MW)`, `Ech. physiques (MW)` et et les six colonnes de production. Les colonees de taux (TCO, TCH), de stockage, de pompage et d'éolienne terrestre sont écarté : elles ne répondent à aucune des deux affirmations.
Les `Ech. physiques (MW)` sont **négatives quand la région exporte** et positives quand elle importe.

**Séparation des filières :** pour la seconde affirmations, nous regroupons le **renouvelable** (éolien + solaire + hydraulique + bioénergies) face au **non renouvelable** (nucléaire + thermique). Le thermique est classé en non renouvelable car la base ne distingue pas sa part fossile de sa part renouvelable.

**Période :**  les **années complètes de 2018 à 2025** seront utilisées. 2026 est écartée car la base ne contient que les données définitives jusqu'à fin 2025. Cette période permet de ne pas conclure sur une seule année et 2022 est une année particulière (production nucléaire en chute, voir [thèse 4](./these-4.md)).


## Arbitrer entre les différentes visualisations possibles

Nous partirons sur un **Line Chart divisé en 3 partis** superposés qui partagent le même axe horizontal (le temps, de 2018 à 2025):

**Echange physique :**avec une ligne de référence à 0 : sous la ligne la région **exporte**, au-dessus elle **importe**;

**Production :** deux courbes, le **renouvelable** (éolien + solaire + hydraulique + bioénergies) et le **non renouvelable** (nucléaire + thermique) ;

**Consommation totale :**, pour la mettre en regard de la production.

Les trois partis étant alignés sur le même temps, on lit directement si les périodes où la région exporte coïncident avec celles où le renouvelable est fort, ce qui répond aux deux affirmations de la thèse.


## Pronostiquer le verdict

Cette thèse est réfutée avec un degré de confiance à 90%.

## Décider des choix techniques


Pour réaliser le graphique, la bibliothèque **D3.js** sera utilisée car elle est une bibliothèque graphique prête à l'emploi : elle propose directement les courbes (line chart) ce qui est suffisant pour la visualisation que l'on souhaite réaliser et évite de tout dessiner à la main.

Pour les interactions, un survol de la souris pour voir la valeur précise, ainsi qu'un filtre pour sélectionner les énergie renouvelables et/ou non renouvelables, afin de comparer plus facilement chaque courbe.

## Confronter le pronostic aux résultats
