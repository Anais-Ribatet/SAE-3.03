# Bilan de prédiction

> 2026-12-16 14:30 - Création du fichier

## 1. Classement par difficulté : prévu et réel

Classement initial (2026-12-08 08:58), de la plus simple à la plus difficile : **T4 → T5 → T2 → T3 → T1**.

La thèse 1 avait été écartée le jour même (15:16), faute de données d'exportation fiables. Le 2026-12-11 (11:27), nous avons trouvé ces données dans la [source 4](./sources/source-4.md) (éCO2mix) et reclassé l'ordre de réalisation des thèses : **T4 → T5 → T2 → T1 → T3**.

Aucune thèse n'a été abandonnée, les 5 sont traitées.

| Thèse | Rang prévu | Ce qui s'est passé | Écart |
|---|---|---|---|
| T4 : effondrement en 2022 | 1 | Le plan a changé deux fois : graphique (36 groupes de barres illisibles → une barre par année, 2018-2025) et filière « Autre » retirée. Il a fallu aussi justifier une échelle fixe 0-60 TWh. | Plus dure que prévu |
| T5 : solaire ×10 | 2 | Il a fallu croiser trois jeux de données (production RTE, parcs, nombre de panneaux). Les sources Enedis et Odré ont été écartées. | Conforme |
| T2 : hiver / été | 3 | Une seule modification : on additionne les relevés au lieu de faire une moyenne. | Plus simple que prévue |
| T1 : export grâce aux renouvelables | 4 (5 au départ) | Réintégrée grâce aux données d'échanges physiques. Le graphique a changé (camembert → ligne + barres). Elle demande un calcul production − consommation confronté aux échanges réels. | Plus dure que T2, conforme au rang 4 |
| T3 : froid et consommation | 5 | Croisement de deux bases (Météo-France sur 17 stations, éCO2mix) et agrégation journalière. Le verdict est moins net que prévu ([voir partie 2](#2-résultat-attendu-et-résultat-obtenu)). | Plus dure que prévu |

**Explication des écarts.** Nous avons jugé la difficulté sur la quantité d'informations disponibles et sur la clarté du graphique, pas sur le travail de croisement et d'interprétation. T4 semblait simple parce que les chiffres étaient connus, mais choisir une représentation lisible et honnête (axe fixe, période justifiée) a pris du temps. T3 paraissait simple (un nuage de points), mais exige de croiser deux sources et d'interpréter une relation qui n'est pas linéaire.

## 2. Résultat attendu et résultat obtenu

| Thèse | Verdict pronostiqué (confiance) | Verdict obtenu | Écart et explication |
|---|---|---|---|
| T1 | Réfutée (90 %) | **Réfutée** : l'exportation n'est pas due aux énergies renouvelables seules. Le nucléaire seul permet à peine d'exporter, les renouvelables seules ne suffisent pas, c'est leur somme qui crée la marge. La région a importé 6,3 TWh en 2022. | Verdict conforme. Nous n'avions pas prévu que la région serait importatrice en 2022. |
| T2 | Confirmée (99 %) | **Confirmée** : la consommation d'hiver est 1,4 à 1,5 fois celle d'été, avec un pic en 2021 (reprise post-Covid) et une baisse en 2022 (crise énergétique, sobriété). | Conforme. Le pic de 2021 n'était pas prévu. |
| T3 | Confirmée (90 %) | **Confirmée, avec nuance** : environ 150 GWh/jour sous 5 °C, environ 90 GWh entre 15 et 20 °C, environ 100 GWh au-dessus de 25 °C. La relation remonte par forte chaleur (climatisation), ce n'est donc pas une droite. | Écart principal du projet : nous avions prévu une relation monotone. La température seule n'explique pas la consommation. |
| T4 | Nuancée (95 %) | **Nuancée** : −15,1 TWh (−30 %) entre 2021 et 2022 (50,4 → 35,3 TWh), due surtout au nucléaire (36,7 → 21,9 TWh). La production remonte ensuite à 52,9 TWh (2023), 55,6 TWh (2024) et 59,0 TWh (2025). | Conforme. La remontée dès 2023 est la preuve décisive : la baisse est réelle mais pas durable. |
| T5 | Confirmée (99 %) | **Confirmée** : production de 1,8 à 7,5 TWh (environ ×4), panneaux de 51 313 à 203 573 (environ ×4), avec une accélération après 2022. | Écart sur le mot « explosé » : la hausse est forte et régulière, mais l'ordre de grandeur est ×4. |

**Explication des écarts.**
- Nos pronostics étaient justes sur le sens (5 verdicts sur 5). Les écarts portent sur l'ampleur et sur le détail (T3, T5, T1 en 2022).
- Les faits de contexte (crise énergétique de 2022, Covid, corrosion sous contrainte à Civaux) sont venus du terrain et ont servi d'explication a posteriori. Nous ne les avions pas anticipés dans les pronostics.
- Le niveau de confiance était plus élevé que justifié pour T5 et T2 (99 %), alors que ces thèses dépendent d'un choix de période et d'un seuil de lecture. Le niveau de 90 % choisi pour T1 et T3 était plus raisonnable.

## 3. Modifications du plan initial

- T4 : graphique (barres mensuelles sur 3 ans → barres annuelles 2018-2025) et période (2020, 2021, 2023 → 2018-2025).
- T2 : moyenne des saisons → somme sur la saison.
- T1 : thèse écartée puis réintégrée ; camembert → mix ligne et barplot.
- Général : le HTML est devenu un template réutilisable (2026-12-14) puis remplacer par le système de composants appris en cours, et les sources Enedis et Odré ont été retirées au profit de RTE (2026-12-11).

## 4. Ce que nous retenons

1. Prendre le temps de lire les données avant de pronostiquer : plusieurs écarts viennent d'un ordre de grandeur supposé et non vérifié.
2. Un verdict « confirmé » ne dit pas tout : T3 est vraie au sens de la thèse, mais la relation n'est pas simple.
3. Choisir la période et l'échelle dès le début (ex : T4) évite de refaire le graphique.
