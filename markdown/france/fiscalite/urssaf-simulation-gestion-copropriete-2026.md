# Simulation Urssaf pour une société de gestion de copropriété, 2026

- Moteur : [API publique Mon entreprise, Urssaf](https://mon-entreprise.urssaf.fr/d%C3%A9veloppeur/api), règles `modele-social` et `modele-as`.
- Simulateurs : [salarié brut/net](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net) et [dirigeant de SAS(U)](https://mon-entreprise.urssaf.fr/simulateurs/sasu).
- Appels réalisés le 12 décembre 2026.
- Portée : paramètres et résultats choisis pour cette simulation, pas reproduction intégrale des réponses, avertissements ou règles du moteur.

## Hypothèses saisies

- Quatre salariées en CDI non cadres à 2 000 € net avant impôt par mois ;
- une directrice en CDI cadre à 3 000 € net avant impôt par mois ;
- un gérant assimilé salarié à 4 000 € net avant impôt par mois ;
- entreprise de catégorie SAS pour les salariés, activité soumise à la TVA ;
- date de création retenue pour ne pas simuler une nouvelle aide à la création : 1er janvier 2020 ;
- pas d'outre-mer, de convention collective particulière ou de taux AT/MP collectif personnalisé ;
- autres paramètres laissés aux valeurs par défaut du simulateur, notamment pour mutuelle, prévoyance et avantages.

Le modèle `modele-as` est utilisé pour le gérant assimilé salarié, sans cotisation chômage ni réduction générale dégressive selon la documentation du simulateur. Une autre forme de gérance, notamment un gérant majoritaire de SARL relevant du statut TNS, demande un autre calcul.

L'outil indique que les conventions collectives et de nombreuses aides ne sont pas intégrées. Les calculs sont indicatifs et ne remplacent ni les bulletins de paie ni les décomptes des organismes.

## Résultats du moteur pour les salariés

La recherche du salaire brut à partir du net a été effectuée par itérations d'appels au moteur, avec un écart inférieur à 0,03 € sur le net mensuel calculé.

| Situation | Brut mensuel | Net calculé | Cotisations salariales mensuelles | Cotisations employeur mensuelles | Coût total employeur mensuel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Une employée non cadre | 2 558,96 € | 2 000,00 € | 558,96 € | 1 046,91 € | 3 605,87 € |
| Directrice cadre | 3 824,59 € | 3 000,03 € | 824,56 € | 1 554,81 € | 5 379,39 € |
| Gérant assimilé salarié | 5 082,46 € | 3 999,98 € | 1 082,48 € | 2 054,96 € | 7 137,43 € |

Le taux AT/MP générique retourné pour les salariés est de 2,08 %. Le coût annuel du gérant assimilé salarié retourné par l'autre modèle est de 85 649,11 €, soit 7 137,43 € par mois.

## Total annuel calculé à partir des résultats

| Composante | Montant annuel |
| --- | ---: |
| Nets avant impôt versés aux six personnes | 180 000,00 € |
| Salaires bruts | 229 714,65 € |
| Cotisations salariales | 49 714,37 € |
| Cotisations employeur | 93 568,94 € |
| **Coût total employeur** | **323 283,59 €** |

Les arrondis mensuels peuvent produire de faibles écarts dans les sommes annuelles. Les montants ne comprennent pas l'impôt sur le revenu du foyer des salariés et du gérant, qui n'est pas un coût employeur.

## Calcul du seuil de chiffre d'affaires

Le seuil recherché est défini ainsi :

```text
Bénéfice taxable = CA HT - coût total employeur - autres charges
IS = 15 % x min(bénéfice taxable, 42 500 €) + 25 % x max(bénéfice taxable - 42 500 €, 0)
Bénéfice après IS = bénéfice taxable - IS
Objectif : bénéfice après IS = 10 % du CA HT
```

Les calculs de seuil sont réalisés localement à partir du résultat Urssaf et de la formule de l'IS confirmée dans la notice 2572 de 2026. La CFE illustrative est reprise de l'exemple précédent : base de 8 000 €, taux communal de 25 %, taxe additionnelle et frais de gestion, soit 2 110 € arrondis.

| Scénario de coûts annuels | Coûts | CA HT nécessaire | CA HT mensuel | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: |
| Coût employeur seul, sans autre frais | 323 283,59 € | 366 481,06 € | 30 540,09 € | 36 648,11 € |
| Avec CFE illustrative | 325 393,59 € | 368 915,68 € | 30 742,97 € | 36 891,57 € |
| CFE illustrative + 40 000 € de frais généraux | 365 393,59 € | 415 069,53 € | 34 589,13 € | 41 506,95 € |
| CFE illustrative + 60 000 € de frais généraux | 385 393,59 € | 438 146,45 € | 36 512,20 € | 43 814,64 € |
| CFE illustrative + 100 000 € de frais généraux | 425 393,59 € | 484 300,30 € | 40 358,36 € | 48 430,03 € |

Le bénéfice après IS est égal à 10 % du CA HT à chaque ligne. Le premier scénario exclut volontairement les autres charges et ne constitue donc pas un budget complet. Les frais généraux des trois derniers scénarios sont des hypothèses de sensibilité, pas des données sectorielles moyennes.

## Addendum pour Nancy : loyer et taux local de CFE

Le [taux officiel 2026 de la Métropole du Grand Nancy](taux-cfe-grand-nancy-2026.md) est de **29,65 %** pour la CFE en fiscalité professionnelle unique. En reprenant la base illustrative de 8 000 €, la CFE est de 2 372 €, la taxe additionnelle de 89,60 € et les frais de gestion de 24,62 €, soit **2 486 € arrondis**.

Les loyers sont comparés à une [annonce de 60 m² à 650 € par mois](nancy-bureau-60m2-logic-immo.md) et à une [annonce de 65 m² à 1 315 € par mois charges comprises](nancy-bureau-65m2-leboncoin.md). Ces annonces ne sont pas des moyennes de marché. Le scénario de 900 € par mois est une hypothèse prudente de travail pour 60 m², non un tarif local garanti.

Les autres hypothèses sont inchangées : coût annuel de l'équipe de 323 283,59 € et 40 000 € de frais généraux. Les coûts incluent loyer et CFE illustrative.

| Loyer mensuel de 60 m² | Coût annuel total | CA HT nécessaire | CA HT mensuel | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: |
| 650 € | 373 569,59 € | **424 503,37 €** | 35 375,28 € | **42 450,34 €** |
| 900 € | 376 569,59 € | **427 964,91 €** | 35 663,74 € | **42 796,49 €** |
| 1 200 € | 380 169,59 € | **432 118,76 €** | 36 009,90 € | **43 211,88 €** |
| 1 214 € | 380 337,59 € | **432 312,60 €** | 36 026,05 € | **43 231,26 €** |

Le scénario de 900 € par mois correspond à 513 557,89 € TTC avec TVA à 20 %. Le scénario de 1 214 € correspond au prix mensuel de l'annonce de 65 m² ramené à 60 m², sans prétendre que les biens sont équivalents. Les honoraires de bail, dépôts de garantie, travaux et meubles ne sont pas inclus.
