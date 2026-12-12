# Simulation Urssaf pour une société de gestion de copropriété, 2026

- Moteur : [API publique Mon entreprise, Urssaf](https://mon-entreprise.urssaf.fr/d%C3%A9veloppeur/api), règles `modele-social` et `modele-as`.
- Simulateurs : [salarié brut/net](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net) et [dirigeant de SAS(U)](https://mon-entreprise.urssaf.fr/simulateurs/sasu).
- Appels réalisés le 12 décembre 2026.
- Portée : paramètres et résultats choisis pour cette simulation, pas reproduction intégrale des réponses, avertissements ou règles du moteur.

## Note de correction du scénario

La première version utilisait la catégorie `entreprise . catégorie juridique = 'SAS'` pour les salariés. Elle supprimait l'assurance chômage et la réduction générale dans le modèle historique, ce qui ne convenait pas à une équipe salariée ordinaire. Cette version utilise le scénario générique du régime salarié, sans cette catégorie, et le modèle assimilé salarié uniquement pour le gérant. Les montants précédents de 323 283,59 € de coût annuel et les seuils associés sont remplacés par les valeurs ci-dessous.

La [réduction générale dégressive unique](service-public-reduction-generale.md) est explicitement prise en compte. En 2026, elle s'applique aux rémunérations inférieures à trois Smic, avec des modalités particulières de calcul. Le gérant reste simulé sans cotisation chômage ni réduction générale selon la documentation du modèle assimilé salarié.

## Hypothèses saisies

- Quatre salariées en CDI non cadres à 2 000 € net avant impôt par mois ;
- une directrice en CDI cadre à 3 000 € net avant impôt par mois ;
- un gérant assimilé salarié à 4 000 € net avant impôt par mois ;
- scénario générique du régime salarié pour les cinq premières personnes, activité soumise à la TVA ;
- date de création retenue pour ne pas simuler une nouvelle aide à la création : 1er janvier 2020 ;
- six salariés, dans la tranche de 5 à 10 personnes du moteur ;
- pas d'outre-mer, de convention collective particulière ou de taux AT/MP collectif personnalisé ;
- autres paramètres laissés aux valeurs par défaut du simulateur, notamment pour mutuelle, prévoyance et avantages.

L'outil indique que les conventions collectives et de nombreuses aides ne sont pas intégrées. Les calculs sont indicatifs et ne remplacent ni les bulletins de paie ni les décomptes des organismes.

## Résultats du moteur pour les salariés

La recherche du salaire brut à partir du net a été effectuée par itérations d'appels au moteur, avec un écart inférieur à 0,03 € sur le net mensuel calculé.

| Situation | Brut mensuel | Net calculé | Cotisations salariales mensuelles | Cotisations employeur mensuelles après allègements | Coût total employeur mensuel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Une employée non cadre | 2 554,22 € | 1 999,98 € | 554,25 € | 702,90 € | 3 257,12 € |
| Directrice cadre | 3 825,68 € | 2 999,98 € | 825,71 € | 1 545,38 € | 5 371,06 € |
| Gérant assimilé salarié | 5 082,46 € | 3 999,98 € | 1 082,48 € | 2 054,96 € | 7 137,43 € |

Le taux AT/MP générique retourné pour les salariés est de 2,08 %. Le coût annuel du gérant assimilé salarié retourné par l'autre modèle est de 85 649,11 €, soit 7 137,43 € par mois.

Pour une employée, la réduction générale retournée est de **412,76 € par mois**. Il ne s'agit donc pas d'une ligne de cotisation oubliée, mais d'un allègement à distinguer du coût avant réduction. Pour la directrice cadre, l'assurance chômage et l'AGS sont aussi incluses dans le calcul. Le gérant assimilé salarié conserve les règles spécifiques de son modèle.

## Total annuel calculé à partir des résultats

| Composante | Montant annuel |
| --- | ---: |
| Nets avant impôt versés aux six personnes | 180 000,00 € |
| Salaires bruts | 229 500,41 € |
| Cotisations salariales | 49 502,04 € |
| Cotisations employeur après allègements | 76 943,13 € |
| **Coût total employeur** | **306 443,54 €** |

Détail du coût total annuel :

| Groupe | Coût annuel |
| --- | ---: |
| Quatre employées | 156 341,71 € |
| Directrice | 64 452,72 € |
| Gérant assimilé salarié | 85 649,11 € |
| **Total** | **306 443,54 €** |

Les arrondis mensuels peuvent produire de faibles écarts dans les sommes annuelles. Les montants ne comprennent pas l'impôt sur le revenu du foyer des salariés et du gérant, qui n'est pas un coût employeur.

## CPF, CSE, assurance chômage et taxe d'apprentissage

La CPF est due au taux de 0,55 % dans ce scénario, soit **1 262,25 € par an** pour l'équipe. Elle ne peut pas être supprimée par une décision interne de l'entreprise. Un projet de réforme légale pourrait la modifier, mais le scénario de droit actuel la conserve.

Le CSE est obligatoire à partir de 11 salariés. Il n'est donc pas créé dans ce scénario de six salariés et n'ajoute aucun coût budgété. Ce n'est pas une ligne de cotisation salariale et sa suppression ne produit aucune économie dans cette simulation.

L'assurance chômage de 4 % pour les cinq salariés concernés représente **6 740,43 € par an**. L'AGS, au taux de 0,25 % retourné par le moteur, représente **421,28 € par an**. Le gérant assimilé salarié n'est pas inclus dans ces montants.

La taxe d'apprentissage, avec la part principale et le solde, est calculée à **1 560,60 € par an**, hors exonération mensuelle particulière liée à l'emploi d'apprentis et hors déductions possibles. La contribution supplémentaire à l'apprentissage liée aux grandes entreprises n'est pas applicable à six salariés.

Sources : [CPF](https://entreprendre.service-public.fr/vosdroits/F22570), [CSE](https://www.service-public.fr/particuliers/vosdroits/F34474), [fiche de paie](https://www.service-public.fr/particuliers/vosdroits/F559), [taxe d'apprentissage](https://entreprendre.service-public.fr/vosdroits/F22574), [assurance chômage et AGS](urssaf-assurance-chomage-ags.md), [réduction générale](service-public-reduction-generale.md).

## Calcul du seuil de chiffre d'affaires

Le seuil recherché est défini ainsi :

```text
Bénéfice taxable = CA HT - coût total employeur - autres charges
IS = 15 % x min(bénéfice taxable, 42 500 €) + 25 % x max(bénéfice taxable - 42 500 €, 0)
Bénéfice après IS = bénéfice taxable - IS
Objectif : bénéfice après IS = 10 % du CA HT
```

Les calculs de seuil sont réalisés localement à partir du résultat Urssaf et de la formule de l'IS confirmée dans la notice 2572 de 2026. La CFE illustrative à Nancy est calculée avec une base de 8 000 €, un taux de 29,65 %, la taxe additionnelle et les frais de gestion, soit 2 486 € arrondis.

| Scénario de coûts annuels | Coûts | CA HT nécessaire | CA HT mensuel | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: |
| Coût employeur seul, sans autre frais | 306 443,54 € | 347 302,68 € | 28 941,89 € | 34 730,27 € |
| Avec CFE illustrative | 308 929,54 € | 350 120,14 € | 29 176,68 € | 35 012,01 € |
| CFE illustrative + 40 000 € de frais généraux | 348 929,54 € | 396 072,55 € | 33 006,05 € | 39 607,25 € |
| CFE illustrative + 60 000 € de frais généraux | 368 929,54 € | 419 149,47 € | 34 929,12 € | 41 914,95 € |
| CFE illustrative + 100 000 € de frais généraux | 408 929,54 € | 465 303,31 € | 38 775,28 € | 46 530,33 € |

Le bénéfice après IS est égal à 10 % du CA HT à chaque ligne. Le premier scénario exclut volontairement les autres charges et ne constitue donc pas un budget complet. Les frais généraux des trois derniers scénarios sont des hypothèses de sensibilité, pas des données sectorielles moyennes.

## Addendum pour Nancy : loyer et taux local de CFE

Le [taux officiel 2026 de la Métropole du Grand Nancy](taux-cfe-grand-nancy-2026.md) est de **29,65 %** pour la CFE en fiscalité professionnelle unique. En reprenant la base illustrative de 8 000 €, la CFE est de 2 372 €, la taxe additionnelle de 89,60 € et les frais de gestion de 24,62 €, soit **2 486 € arrondis**.

Les loyers sont comparés à une [annonce de 60 m² à 650 € par mois](nancy-bureau-60m2-logic-immo.md) et à une [annonce de 65 m² à 1 315 € par mois charges comprises](nancy-bureau-65m2-leboncoin.md). Ces annonces ne sont pas des moyennes de marché. Le scénario de 900 € par mois est une hypothèse prudente de travail pour 60 m², non un tarif local garanti.

Les autres hypothèses sont inchangées : coût annuel de l'équipe de 306 443,54 € et 40 000 € de frais généraux. Les coûts incluent loyer et CFE illustrative.

| Loyer mensuel de 60 m² | Coût annuel total | CA HT nécessaire | CA HT mensuel | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: |
| 650 € | 356 729,54 € | **405 072,55 €** | 33 756,05 € | **40 507,25 €** |
| 900 € | 359 729,54 € | **408 534,08 €** | 34 044,51 € | **40 853,41 €** |
| 1 200 € | 363 329,54 € | **412 687,93 €** | 34 390,66 € | **41 268,79 €** |
| 1 214 € | 363 497,54 € | **412 881,78 €** | 34 406,81 € | **41 288,18 €** |

Le scénario de 900 € par mois correspond à 490 240,90 € TTC avec TVA à 20 %. Le scénario de 1 214 € correspond au prix mensuel de l'annonce de 65 m² ramené à 60 m², sans prétendre que les biens sont équivalents. Les honoraires de bail, dépôts de garantie, travaux et meubles ne sont pas inclus.

## Projection mécanique d'une suppression de la CPF, sans changement du CSE

Une éventuelle modification légale de la CPF réduirait mécaniquement le coût annuel de 1 262,25 €. À loyer et autres frais constants, le scénario central à Nancy passerait de 408 534,08 € à **407 077,64 € de CA HT**. Ce n'est **pas une option de gestion légale actuelle**, mais une sensibilité pour discuter d'une réforme. Le CSE n'ayant pas de coût budgété à six salariés, sa suppression n'a aucun effet sur ce calcul.
