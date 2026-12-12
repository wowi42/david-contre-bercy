# Gestion de copropriété : coût de l'équipe, fiche de paie et CA pour 10 % de bénéfice après IS

Simulation réalisée le 12 décembre 2026 avec l'API publique Mon entreprise de l'Urssaf. Les résultats sont des estimations, pas un décompte de paie ni un avis fiscal personnalisé.

## 1. Réponse synthétique

- **Coût annuel de l'équipe : environ 306 444 €**, soit **25 537 € par mois**, cotisations employeur après allègements incluses.
- **Plancher mathématique : environ 347 303 € de CA HT par an**, hors tout autre frais. Ce plancher n'est pas un budget complet.
- **Scénario central à Nancy : environ 408 534 € de CA HT par an**, soit **34 045 € par mois**, avec un bureau de 60 m² à 900 € par mois, la CFE illustrative et 40 000 € d'autres frais. Le bénéfice après IS est de **40 853 €**, soit 10 % du CA.
- **Avec l'annonce de 60 m² à 650 € par mois**, le seuil devient **405 073 € HT par an**.

Le bénéfice calculé est celui de la société après impôt sur les sociétés. Il ne s'agit pas du revenu net du dirigeant ni d'un résultat après distribution ou impôt sur le revenu du foyer.

**Correction de modèle :** la première version de cette note utilisait la catégorie SAS dans le modèle historique des salariés. Elle supprimait l'assurance chômage et la réduction générale, ce qui ne convenait pas à une équipe salariée ordinaire. La présente version reprend le scénario générique du régime salarié pour les cinq employés, et le modèle assimilé salarié uniquement pour le gérant. Les valeurs précédentes ne sont donc pas retenues.

## 2. Hypothèses retenues

La demande ne précise pas les statuts. La simulation choisit explicitement :

- quatre employées en CDI non cadres à **2 000 € net avant impôt par mois** ;
- une directrice en CDI cadre à **3 000 € net avant impôt par mois** ;
- un gérant **assimilé salarié** à **4 000 € net avant impôt par mois** ;
- le scénario générique du régime salarié pour les cinq premières personnes ;
- une société de services à l'IS, éligible au taux réduit PME ;
- une activité de gestion de copropriété soumise au taux normal de TVA de 20 % ;
- une entreprise créée avant la période simulée, hors outre-mer ;
- six salariés, donc pas de CSE obligatoire à cet effectif ;
- les valeurs par défaut du simulateur pour mutuelle, prévoyance, convention collective et autres paramètres non renseignés ;
- le taux AT/MP générique du moteur, à **2,08 %**, sans taux collectif particulier ;
- pas d'aide à la création ni d'exonération particulière autre que la réduction générale calculée par le moteur.

Les montants de net sont compris **avant prélèvement de l'impôt sur le revenu du foyer**. Si les montants demandés étaient des nets après impôt, les bruts et les coûts seraient différents.

La [réduction générale dégressive unique](../sources/france/fiscalite/service-public-reduction-generale.md) s'applique en 2026 aux rémunérations inférieures à trois Smic. Le simulateur la calcule sur les salariés concernés. Elle n'est pas appliquée au gérant assimilé salarié, conformément à la documentation de ce modèle.

Sources : [paramètres et résultats de la simulation](../sources/france/fiscalite/urssaf-simulation-gestion-copropriete-2026.md), [simulateur salarié](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net), [simulateur dirigeant de SAS(U)](https://mon-entreprise.urssaf.fr/simulateurs/sasu), [BOFiP, taux normal de TVA](../markdown/france/fiscalite/bofip-tva-taux-normal.md).

## 3. Coût mensuel de l'équipe

| Personne | Net mensuel | Brut mensuel | Cotisations salariales | Cotisations employeur après allègements | Coût total employeur mensuel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Une employée non cadre | 2 000 € | 2 554 € | 554 € | 703 € | **3 257 €** |
| Quatre employées non cadres | 8 000 € | 10 217 € | 2 217 € | 2 812 € | **13 028 €** |
| Directrice cadre | 3 000 € | 3 826 € | 826 € | 1 545 € | **5 371 €** |
| Gérant assimilé salarié | 4 000 € | 5 082 € | 1 082 € | 2 055 € | **7 137 €** |
| **Total** | **15 000 €** | **19 125 €** | **4 125 €** | **6 412 €** | **25 537 €** |

Le salaire brut comprend les cotisations salariales. Le coût employeur comprend en plus les cotisations patronales, après les allègements calculés par le moteur. Ce coût n'inclut pas automatiquement le loyer, le matériel, les logiciels, les déplacements ou la comptabilité.

## 4. Coût annuel de l'équipe

| Composante | Montant annuel |
| --- | ---: |
| Nets avant impôt versés aux six personnes | 180 000 € |
| Cotisations salariales | 49 502 € |
| **Salaires bruts** | **229 500 €** |
| Cotisations employeur après allègements | 76 943 € |
| **Coût total employeur** | **306 444 €** |

Détail du coût total annuel :

| Groupe | Coût annuel |
| --- | ---: |
| Quatre employées | 156 342 € |
| Directrice | 64 453 € |
| Gérant assimilé salarié | 85 649 € |
| **Total** | **306 444 €** |

Les cotisations ne sont pas une taxe sur le chiffre d'affaires. Elles financent la protection sociale. Elles ne doivent pas être supprimées au nom d'une prétendue simplification du système social.

Source : [cotisations salariales du secteur privé](../markdown/france/fiscalite/service-public-cotisations-salariales.md). Pour le dirigeant assimilé salarié, la situation choisie est décrite dans la [fiche SASU](../markdown/france/fiscalite/service-public-dirigeant-sasu.md), sans préjuger de la forme réelle de la société.

## 5. Fiche de paie type pour une employée non cadre

Cette section répond à la demande de voir les éléments qui composent une fiche de paie normale. Les montants reprennent le scénario générique du moteur pour **2 000 € net avant impôt par mois**.

### 5.1. Du brut au net du salarié

| Élément | Principe | Montant mensuel |
| --- | --- | ---: |
| Salaire brut | Avant cotisations salariales | 2 554,22 € |
| Cotisations salariales | Retenues sur le brut | 554,25 € |
| **Net avant impôt** | Versé avant prélèvement à la source | **1 999,98 €** |
| Prélèvement à la source | Dépend du foyer et du taux transmis à l'employeur | Non simulé |
| **Net après impôt** | Non calculé sans situation personnelle | Non simulé |

Les taux de référence du secteur privé comprennent notamment :

| Famille salariale | Taux de référence |
| --- | --- |
| CSG | 9,2 % sur 98,25 % du brut, dont 2,4 % non déductibles |
| CRDS | 0,5 % sur 98,25 % du brut |
| Vieillesse plafonnée | 6,90 % dans la limite du plafond |
| Vieillesse déplafonnée | 0,40 % |
| Retraite complémentaire tranche 1 | 3,15 % |
| Retraite complémentaire tranche 2 | 8,64 % |
| APEC pour les cadres | 0,024 % |
| Cotisation chômage du salarié | Supprimée depuis le 1er octobre 2018 |

Ces taux ne suffisent pas à fabriquer une fiche réelle : plafonds, tranches, âge, convention collective, mutuelle, avantages et statut doivent être connus. Le prélèvement à la source n'est pas un coût employeur supplémentaire, mais une retenue sur le salaire.

Source : [cotisations salariales du secteur privé](../markdown/france/fiscalite/service-public-cotisations-salariales.md).

### 5.2. Détail du coût employeur avant réduction générale

Le moteur permet de distinguer les cotisations patronales de l'allègement. Pour la même employée, il retourne :

| Rubrique employeur | Montant mensuel |
| --- | ---: |
| Maladie, maternité, invalidité et décès | 332,05 € |
| Accidents du travail et maladies professionnelles | 53,13 € |
| Vieillesse plafonnée | 218,39 € |
| Vieillesse déplafonnée | 53,89 € |
| Retraite complémentaire, CEG et CET | 153,51 € |
| Allocations familiales | 134,10 € |
| Assurance chômage et AGS | 108,55 € |
| Autres contributions employeur | 42,04 € |
| Prévoyance incapacité, invalidité et décès | 0,00 € |
| Prévoyance santé, valeur par défaut du modèle | 20,00 € |
| **Sous-total avant réduction générale** | **1 115,66 €** |
| Réduction générale dégressive unique | -412,76 € |
| **Cotisations employeur après allègement** | **702,90 €** |
| **Coût total employeur mensuel** | **3 257,12 €** |

Les autres contributions regroupent notamment la taxe d'apprentissage, la CPF, le FNAL, la CSA et le versement mobilité. Les règles collectives et la prévoyance doivent être remplacées par les données de l'entreprise réelle. Le sous-total n'est donc pas une fiche de paie définitive.

### 5.3. CPF, CSE et taxe d'apprentissage

| Élément | Règle dans ce scénario | Montant annuel |
| --- | --- | ---: |
| **CPF**, contribution à la formation professionnelle | Obligatoire à 0,55 % de la masse salariale brute pour moins de 11 salariés | **1 262,25 €** |
| **CSE**, comité social et économique | Non obligatoire à six salariés, aucun coût budgété | **0 €** |
| **Taxe d'apprentissage**, part principale et solde | Calculée avec la part principale et le solde, hors exonérations ou déductions particulières | **1 560,60 €** |
| **Assurance chômage** pour les cinq salariés | Taux de 4 % pour les contrats concernés, hors gérant assimilé salarié | **6 740,43 €** |
| **AGS** pour les cinq salariés | Taux de 0,25 % retourné par le moteur | **421,28 €** |

**Le CSE ne peut pas être « supprimé » pour économiser de l'argent dans ce scénario, puisqu'il n'est pas requis à six salariés.** Il devient obligatoire lorsque le seuil de 11 salariés est atteint pendant 12 mois consécutifs. Il ne s'agit pas d'une cotisation salariale : les coûts de fonctionnement, de réunion, de formation et de délégation doivent alors être organisés séparément.

La CPF, la taxe d'apprentissage et l'assurance chômage sont conservées dans le scénario légal. Une modification de ces obligations nécessiterait une réforme, pas une simple décision interne de ne plus les payer.

Sources : [CPF](../markdown/france/fiscalite/service-public-cpf.md), [CSE](../markdown/france/fiscalite/service-public-cse.md), [fiche de paie](../markdown/france/fiscalite/service-public-fiche-paie.md), [taxe d'apprentissage](../markdown/france/fiscalite/service-public-taxe-apprentissage.md), [assurance chômage et AGS](../markdown/france/fiscalite/urssaf-assurance-chomage-ags.md).

### 5.4. Effet mécanique d'une suppression de la CPF par réforme

Si une future réforme supprimait la CPF, le coût annuel de l'équipe diminuerait de 1 262,25 €. Dans le scénario central à Nancy, le CA nécessaire pour obtenir 10 % après IS passerait d'environ 408 534 € à **407 078 € HT par an**.

Ce n'est **pas une économie légale immédiate**, mais une sensibilité pour discuter une réforme. Le CSE n'a aucun effet sur le CA dans ce scénario, puisqu'il n'est pas obligatoire à six salariés.

## 6. Méthode de calcul du CA nécessaire

Pour un chiffre d'affaires annuel HT noté `R` et des charges annuelles notées `C` :

```text
Bénéfice taxable = R - C
IS = 15 % x min(bénéfice taxable, 42 500 €) + 25 % x max(bénéfice taxable - 42 500 €, 0)
Bénéfice après IS = bénéfice taxable - IS
Objectif : bénéfice après IS = 10 % de R
```

Le taux réduit de 15 % est appliqué jusqu'à 42 500 € de bénéfice sous les conditions confirmées par la [notice IS 2572 de 2026](../markdown/france/fiscalite/impots-is-notice-2572-2026.md). Au-delà, la fraction supérieure est taxée à 25 %.

Dans tous les scénarios présentés, le bénéfice taxable dépasse ce seuil. La totalité du bénéfice n'est donc pas taxée à 15 %, ni à 25 %.

## 7. CA nécessaire selon les autres charges

| Scénario | Coût annuel total | CA HT annuel nécessaire | CA HT mensuel | IS | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Coût employeur seul, hors tout autre frais | 306 444 € | **347 303 €** | 28 942 € | 6 129 € | **34 730 €** |
| Avec CFE illustrative | 308 930 € | **350 120 €** | 29 177 € | 6 179 € | **35 012 €** |
| CFE illustrative + 40 000 € de frais généraux | 348 930 € | **396 073 €** | 33 006 € | 7 536 € | **39 607 €** |
| CFE illustrative + 60 000 € de frais généraux | 368 930 € | **419 149 €** | 34 929 € | 8 305 € | **41 915 €** |
| CFE illustrative + 100 000 € de frais généraux | 408 930 € | **465 303 €** | 38 775 € | 9 843 € | **46 530 €** |

Chaque ligne produit un bénéfice après IS égal à 10 % du CA HT. Les montants sont arrondis à l'euro le plus proche.

**Le premier scénario n'est pas une estimation de fonctionnement réel.** Il exclut volontairement toutes les autres dépenses. Il donne seulement un plancher mathématique pour le modèle salarial choisi.

Les scénarios avec 40 000 €, 60 000 € et 100 000 € de frais généraux servent de sensibilité. Ils ne constituent pas une moyenne sectorielle et ne remplacent pas le budget de la société.

## 8. CFE et TVA à Nancy

Le [taux officiel 2026 de la Métropole du Grand Nancy](../sources/france/fiscalite/taux-cfe-grand-nancy-2026.md) est de **29,65 %** en fiscalité professionnelle unique. Avec la base illustrative de 8 000 € :

```text
CFE : 8 000 € x 29,65 % = 2 372,00 €
Taxe additionnelle : 8 000 € x 1,12 % = 89,60 €
Frais de gestion : (2 372 € + 89,60 €) x 1 % = 24,62 €
Total arrondi : 2 486 €
```

La base de 8 000 € n'est pas la valeur locative du bureau simulé. Le taux de 29,65 % est documenté, mais l'impôt réel exige l'adresse, les locaux utilisés en N-2 et leur valeur locative. Il ne se calcule pas directement à partir du loyer.

La CVAE est nulle dans tous les scénarios présentés, car le CA reste inférieur à 500 000 €. Un autre niveau de charges pourrait faire franchir ce seuil et nécessiter une nouvelle simulation.

Si tous les honoraires sont soumis à 20 % de TVA :

- le scénario plancher de **347 303 € HT** correspond à **416 763 € TTC** facturés ;
- le scénario central à Nancy de **408 534 € HT** correspond à **490 241 € TTC** facturés.

La TVA collectée et déductible est un flux distinct du bénéfice. Le CA recherché est bien exprimé **hors TVA**, pas en montant total facturé au client.

## 9. Bureau de 60 m² à Nancy

Deux exemples publics permettent de borner la réflexion :

| Exemple | Prix mensuel | Prix annuel | Prix par m² et par an | Limite |
| --- | ---: | ---: | ---: | --- |
| [Bureau de 60 m² à Nancy](../sources/france/fiscalite/nancy-bureau-60m2-logic-immo.md) | 650 € charges comprises hors taxes, dont 600 € de loyer HT et 50 € de provisions | 7 800 € | 130 € | Une annonce, pas une moyenne |
| [Bureau de 65 m² à Nancy](../sources/france/fiscalite/nancy-bureau-65m2-leboncoin.md) | 1 315 € charges comprises | 15 780 € | 242,77 € | Une autre annonce, avec d'autres prestations possibles |

Ces prix représentent environ **110 à 243 € par m² et par an** si l'on ajoute aussi [un exemple de 70 m² à 640,84 € trouvé dans les annonces SeLoger](https://www.seloger.com/recherche/location/locaux-professionnels/nancy-54000/saint-pierre-rene-ii-54000/nbh2fr3800). Cette amplitude illustre la variabilité des biens et ne mesure pas un prix moyen de Nancy.

Le scénario central retient **900 € par mois pour 60 m²**, soit **10 800 € par an**. Il ne s'agit pas d'un tarif de marché garanti, mais d'un budget de travail intermédiaire. Le scénario de 650 € utilise l'annonce directement, et celui de 1 200 € teste une marge de prudence supplémentaire.

Les honoraires de bail, le dépôt de garantie, le mobilier et les travaux ne sont pas inclus. Le régime de TVA du bail et la récupération éventuelle de TVA sur le loyer et les autres achats ne sont pas modélisés : ils doivent être vérifiés avec le bailleur et la comptabilité.

## 10. Détail des 40 000 € de frais généraux

Le scénario de 40 000 € de frais généraux est illustré par la répartition suivante, à remplacer par les devis et dépenses réelles :

| Poste annuel | Hypothèse de travail |
| --- | ---: |
| Logiciels métier, informatique et support | 6 000 € |
| Comptabilité, paie et conseil juridique | 9 000 € |
| Assurances et responsabilité civile professionnelle | 3 000 € |
| Téléphonie et accès internet | 2 400 € |
| Déplacements et visites de copropriétés | 6 000 € |
| Fournitures et fonctionnement du bureau | 2 400 € |
| Frais bancaires et moyens de paiement | 1 200 € |
| Formation et prévention | 3 000 € |
| Développement commercial | 3 000 € |
| Autres dépenses et marge pour imprévus | 4 000 € |
| **Total** | **40 000 €** |

Cette répartition est une hypothèse de travail, pas un tarif de prestataires ni une moyenne sectorielle. Elle exclut les cotisations déjà comptées dans le coût du personnel et le loyer déjà présenté séparément.

## 11. Coût annuel complet du scénario central à Nancy

| Composante | Montant annuel |
| --- | ---: |
| Coût total employeur de l'équipe | 306 444 € |
| Loyer de 60 m² à 900 € par mois | 10 800 € |
| CFE illustrative à Nancy | 2 486 € |
| Autres frais détaillés ci-dessus | 40 000 € |
| **Coût annuel total** | **359 730 €** |

Le scénario conserve un objectif de bénéfice après IS égal à 10 % du CA HT :

- **CA HT nécessaire : 408 534 € par an**, soit **34 045 € par mois** ;
- bénéfice avant IS : **48 795 €** ;
- IS : **7 951 €** ;
- bénéfice après IS : **40 853 €** ;
- montant avec TVA à 20 % : **490 241 € TTC**.

Ce scénario est plus utile qu'un calcul du seul coût de personnel, mais il reste une estimation. Il ne tient pas compte des dépenses d'installation, du besoin en fonds de roulement ni de la fiscalité personnelle du dirigeant.

### Sensibilité au loyer mensuel

| Loyer mensuel de 60 m² | Coût annuel total | CA HT nécessaire | Bénéfice après IS |
| --- | ---: | ---: | ---: |
| 650 €, exemple d'annonce | 356 730 € | **405 073 €** | **40 507 €** |
| 900 €, scénario central | 359 730 € | **408 534 €** | **40 853 €** |
| 1 200 €, hypothèse prudente | 363 330 € | **412 688 €** | **41 269 €** |
| 1 214 €, prix de l'annonce de 65 m² ramené à 60 m² | 363 498 € | **412 882 €** | **41 288 €** |

La formule utilisée reste : coût total annuel + loyer annuel + CFE illustrative + autres frais, puis application du taux réduit de 15 % jusqu'à 42 500 € de bénéfice et de 25 % au-delà.

**Le scénario central recommandé pour la discussion est donc un budget de 60 m² à 900 € par mois et un objectif d'environ 408 500 € de CA HT par an.** Le scénario à 650 € par mois conduit à une cible proche de 405 000 € HT. Il faut ensuite remplacer les hypothèses de loyer, de valeur locative et de frais par les documents réels.

## 12. Ce qui manque avant une décision réelle

La simulation doit être complétée avec :

- le statut exact du gérant et la forme juridique de la société ;
- les bulletins de paie réels, la convention collective, la mutuelle et la prévoyance ;
- le loyer, les logiciels métier, la comptabilité, les assurances, les déplacements, le matériel, les télécommunications et la formation ;
- la CFE et la taxe foncière éventuelle ;
- les autres charges déductibles et les dépenses non déductibles ;
- le plan de financement initial, le besoin en fonds de roulement et les délais de paiement ;
- la fiscalité personnelle du dirigeant et les dividendes éventuels.

Si le gérant est majoritaire dans une SARL et relève du statut de travailleur non salarié, **la simulation assimilé salarié n'est pas applicable**. Son coût, ses droits sociaux et la fiscalité de sa rémunération doivent être recalculés. Le seuil de CA de la société ne doit pas être déduit du seul net souhaité sans connaître ce statut.

Le résultat après IS ne mesure pas non plus la trésorerie disponible. Une entreprise peut être bénéficiaire et manquer de liquidités si elle paie ses charges avant d'encaisser ses honoraires.

## 13. Lecture opérationnelle

Pour le scénario central à Nancy :

- viser **environ 408 500 € de CA HT par an** ;
- obtenir environ **48 795 € de bénéfice avant IS** ;
- payer environ **7 951 € d'IS** dans les conditions du taux réduit PME ;
- conserver environ **40 853 € de bénéfice après IS**, soit 10 % du CA.

Le chiffre de 347 303 € est uniquement le plancher sans autre frais. Le chiffre de 408 534 € est le repère central, mais il doit être remplacé par le résultat obtenu avec les charges réelles de la société.

Pour convertir ce besoin en honoraires de gestion, la formule est simple :

```text
Honoraires HT par lot et par mois = CA HT annuel nécessaire / nombre de lots gérés / 12
```

Le nombre de lots, le montant des honoraires et les prestations réellement facturées doivent ensuite permettre de vérifier la cohérence commerciale du projet.
