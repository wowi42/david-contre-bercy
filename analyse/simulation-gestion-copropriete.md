# Gestion de copropriété : coût de l'équipe et CA nécessaire pour 10 % de bénéfice après IS

Simulation réalisée le 12 décembre 2026 avec l'API publique Mon entreprise de l'Urssaf. Les résultats sont des estimations, pas un décompte de paie ni un avis fiscal personnalisé.

## 1. Réponse en trois chiffres

- **Coût annuel de l'équipe : environ 323 284 €**, soit **26 940 € par mois**, cotisations employeur incluses.
- **Plancher mathématique : environ 366 481 € de CA HT par an**, sans aucun autre frais que ce coût de personnel. Ce plancher n'est pas un budget complet.
- **Repère avec la CFE illustrative et 40 000 € de frais généraux : environ 415 070 € de CA HT par an**, soit **34 589 € par mois**, pour obtenir **41 507 € de bénéfice après IS**, soit 10 % du CA.

Le bénéfice calculé est celui de la société après impôt sur les sociétés. Il ne s'agit pas du revenu net du dirigeant ni d'un résultat après distribution ou impôt sur le revenu du foyer.

### 1.1. Variante locale à Nancy

Pour un bureau de 60 m² à Nancy, le scénario central retient **900 € par mois**, une **CFE illustrative de 2 486 €** au taux officiel de 29,65 % dans la Métropole du Grand Nancy et les mêmes 40 000 € de frais généraux. Le CA cible devient **427 965 € HT par an**, contre 424 503 € HT avec l'exemple d'annonce à 650 € par mois. Le détail du loyer, des autres frais et des sources figure à la [section 10](#10-version-locale--bureau-de-60-m²-à-nancy).

## 2. Hypothèses retenues

La demande ne précise pas les statuts. La simulation principale choisit explicitement :

- quatre employées en CDI non cadres à **2 000 € net avant impôt par mois** ;
- une directrice en CDI cadre à **3 000 € net avant impôt par mois** ;
- un gérant **assimilé salarié** à **4 000 € net avant impôt par mois** ;
- une société de services à l'IS, éligible au taux réduit PME ;
- une activité de gestion de copropriété soumise au taux normal de TVA de 20 % ;
- une entreprise de catégorie SAS pour les salariés, hors outre-mer, créée avant la période simulée ;
- les valeurs par défaut du simulateur pour mutuelle, prévoyance, convention collective et autres paramètres non renseignés ;
- le taux AT/MP générique du moteur, à **2,08 %**, sans taux collectif particulier ;
- pas d'aide à la création ni d'exonération particulière.

Les montants de net sont compris **avant prélèvement de l'impôt sur le revenu du foyer**. Si les montants demandés étaient des nets après impôt, les bruts et coûts seraient différents.

Le BOFiP soumet notamment au taux normal de TVA les administrateurs de biens et syndics de copropriété agissant pour le compte d'un propriétaire, d'une société ou d'un syndicat. Les opérations particulières de location ou d'assurance doivent être examinées séparément.

Sources : [paramètres et résultats de la simulation](../sources/france/fiscalite/urssaf-simulation-gestion-copropriete-2026.md), [simulateur salarié](https://mon-entreprise.urssaf.fr/simulateurs/salaire-brut-net), [simulateur dirigeant de SAS(U)](https://mon-entreprise.urssaf.fr/simulateurs/sasu), [BOFiP, taux normal de TVA](../markdown/france/fiscalite/bofip-tva-taux-normal.md).

## 3. Coût mensuel de l'équipe

| Personne | Net mensuel | Brut mensuel | Cotisations salariales | Cotisations employeur | Coût total employeur mensuel |
| --- | ---: | ---: | ---: | ---: | ---: |
| Une employée non cadre | 2 000 € | 2 559 € | 559 € | 1 047 € | **3 606 €** |
| Quatre employées non cadres | 8 000 € | 10 236 € | 2 236 € | 4 188 € | **14 423 €** |
| Directrice cadre | 3 000 € | 3 825 € | 825 € | 1 555 € | **5 379 €** |
| Gérant assimilé salarié | 4 000 € | 5 082 € | 1 082 € | 2 055 € | **7 137 €** |
| **Total** | **15 000 €** | **19 143 €** | **4 143 €** | **7 797 €** | **26 940 €** |

Le salaire brut comprend les cotisations salariales. Le coût employeur comprend en plus les cotisations patronales. Ce dernier n'inclut pas automatiquement le loyer, le matériel, les logiciels, les déplacements, la comptabilité ou les autres frais de l'entreprise.

Le gérant est simulé avec le modèle des assimilés salariés, qui ne calcule pas de cotisation chômage ni de réduction générale dégressive pour ce statut.

## 4. Coût annuel de l'équipe

| Composante | Montant annuel |
| --- | ---: |
| Nets avant impôt versés aux six personnes | 180 000 € |
| Cotisations salariales | 49 714 € |
| **Salaires bruts** | **229 715 €** |
| Cotisations employeur | 93 569 € |
| **Coût total employeur** | **323 284 €** |

Détail du coût total annuel :

| Groupe | Coût annuel |
| --- | ---: |
| Quatre employées | 173 082 € |
| Directrice | 64 553 € |
| Gérant assimilé salarié | 85 649 € |
| **Total** | **323 284 €** |

Ces cotisations ne sont pas une taxe sur le chiffre d'affaires. Elles financent la protection sociale. Elles ne doivent pas être supprimées au nom d'une prétendue simplification du système social.

Source : [cotisations salariales du secteur privé](../markdown/france/fiscalite/service-public-cotisations-salariales.md). Pour le dirigeant assimilé salarié, la situation choisie est décrite dans la [fiche SASU](../markdown/france/fiscalite/service-public-dirigeant-sasu.md), sans préjuger de la forme réelle de la société.

## 5. Méthode de calcul du CA nécessaire

Pour un chiffre d'affaires annuel HT noté `R` et des charges annuelles notées `C` :

```text
Bénéfice taxable = R - C
IS = 15 % x min(bénéfice taxable, 42 500 €) + 25 % x max(bénéfice taxable - 42 500 €, 0)
Bénéfice après IS = bénéfice taxable - IS
Objectif : bénéfice après IS = 10 % de R
```

Le taux réduit de 15 % est appliqué jusqu'à 42 500 € de bénéfice sous les conditions confirmées par la [notice IS 2572 de 2026](../markdown/france/fiscalite/impots-is-notice-2572-2026.md). Au-delà, la fraction supérieure est taxée à 25 %.

Dans tous les scénarios présentés, le bénéfice taxable dépasse légèrement ou nettement ce seuil. La totalité du bénéfice n'est donc pas taxée à 15 %, ni à 25 %.

## 6. CA nécessaire selon les autres charges

| Scénario | Coût annuel total | CA HT annuel nécessaire | CA HT mensuel | IS | Bénéfice après IS |
| --- | ---: | ---: | ---: | ---: | ---: |
| Coût employeur seul, hors tout autre frais | 323 284 € | **366 481 €** | 30 540 € | 6 549 € | **36 648 €** |
| Avec CFE illustrative | 325 394 € | **368 916 €** | 30 743 € | 6 631 € | **36 892 €** |
| CFE illustrative + 40 000 € de frais généraux | 365 394 € | **415 070 €** | 34 589 € | 8 169 € | **41 507 €** |
| CFE illustrative + 60 000 € de frais généraux | 385 394 € | **438 146 €** | 36 512 € | 8 938 € | **43 815 €** |
| CFE illustrative + 100 000 € de frais généraux | 425 394 € | **484 300 €** | 40 358 € | 10 477 € | **48 430 €** |

Chaque ligne produit un bénéfice après IS égal à 10 % du CA HT. Les montants sont arrondis à l'euro le plus proche.

**Le premier scénario n'est pas une estimation de fonctionnement réel.** Il exclut volontairement toutes les autres dépenses. Il donne seulement un plancher mathématique pour le modèle salarial choisi.

Les scénarios avec 40 000 €, 60 000 € et 100 000 € de frais généraux servent de sensibilité. Ils ne constituent pas une moyenne sectorielle et ne remplacent pas le budget de la société.

## 7. CFE et TVA dans l'exemple

La CFE illustrative retenue est la même que dans la note fiscale précédente :

```text
Base CFE : 8 000 €
Taux communal illustratif : 25 %
CFE : 2 000 €
Taxe additionnelle de 1,12 % de la base : 89,60 €
Frais de gestion de 1 % : 20,90 €
Total arrondi : 2 110 €
```

Le montant réel dépend des locaux et de la commune. Il ne peut pas être déduit du seul chiffre d'affaires. La CFE et les autres taxes locales doivent être remplacées par les montants de l'avis d'imposition réel.

La CVAE est nulle dans tous les scénarios présentés, car le CA reste inférieur à 500 000 €. Un autre niveau de charges pourrait faire franchir ce seuil et nécessiter une nouvelle simulation.

Si tous les honoraires sont soumis à 20 % de TVA :

- le scénario plancher de **366 481 € HT** correspond à **439 777 € TTC** facturés ;
- le scénario avec CFE et 40 000 € de frais généraux, **415 070 € HT**, correspond à **498 083 € TTC** facturés.

La TVA collectée et déductible est un flux distinct du bénéfice. Le CA recherché est bien exprimé **hors TVA**, pas en montant total facturé au client.

## 8. Ce qui manque avant une décision réelle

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

## 9. Lecture opérationnelle

Pour le scénario avec CFE illustrative et 40 000 € de frais généraux :

- viser **environ 415 000 € de CA HT par an** ;
- obtenir environ **49 676 € de bénéfice avant IS** ;
- payer environ **8 169 € d'IS** dans les conditions du taux réduit PME ;
- conserver environ **41 507 € de bénéfice après IS**, soit 10 % du CA.

Le chiffre de 366 481 € est uniquement le plancher sans autre frais. Le chiffre de 415 070 € est le repère le plus utile parmi les scénarios intermédiaires, mais il doit être remplacé par le résultat obtenu avec les charges réelles de la société.

Pour convertir ce besoin en honoraires de gestion, la formule est simple :

```text
Honoraires HT par lot et par mois = CA HT annuel nécessaire / nombre de lots gérés / 12
```

Le nombre de lots, le montant des honoraires et les prestations réellement facturées doivent ensuite permettre de vérifier la cohérence commerciale du projet.

## 10. Version locale : bureau de 60 m² à Nancy

Cette section ajoute un scénario local au modèle précédent. Elle conserve les mêmes salaires et le même taux réduit d'IS. Elle remplace la CFE générique par le taux officiel de la Métropole du Grand Nancy et ajoute un loyer estimé à partir d'annonces, sans les transformer en moyenne de marché.

### 10.1. Estimation du loyer

Deux exemples publics permettent de borner la réflexion :

| Exemple | Prix mensuel | Prix annuel | Prix par m² et par an | Limite |
| --- | ---: | ---: | ---: | --- |
| [Bureau de 60 m² à Nancy](../sources/france/fiscalite/nancy-bureau-60m2-logic-immo.md) | 650 € charges comprises hors taxes, dont 600 € de loyer HT et 50 € de provisions | 7 800 € | 130 € | Une annonce, pas une moyenne |
| [Bureau de 65 m² à Nancy](../sources/france/fiscalite/nancy-bureau-65m2-leboncoin.md) | 1 315 € charges comprises | 15 780 € | 242,77 € | Une autre annonce, avec d'autres prestations possibles |

Ces prix représentent environ **110 à 243 € par m² et par an** si l'on ajoute aussi [un exemple de 70 m² à 640,84 € trouvé dans les annonces SeLoger](https://www.seloger.com/recherche/location/locaux-professionnels/nancy-54000/saint-pierre-rene-ii-54000/nbh2fr3800). Cette amplitude illustre la variabilité des biens et ne mesure pas un prix moyen de Nancy.

Le scénario central retient **900 € par mois pour 60 m²**, soit **10 800 € par an**. Il ne s'agit pas d'un tarif de marché garanti, mais d'un budget de travail intermédiaire. Le scénario de 650 € utilise l'annonce directement, et celui de 1 200 € teste une marge de prudence supplémentaire.

Les honoraires de bail, le dépôt de garantie, le mobilier et les travaux ne sont pas inclus. Ils doivent être chiffrés séparément avant la signature, notamment pour la trésorerie initiale.

Le loyer est traité comme un coût d'exploitation. Le régime de TVA du bail et la récupération éventuelle de TVA sur le loyer et les autres achats ne sont pas modélisés : ils doivent être vérifiés avec le bailleur et la comptabilité.

### 10.2. CFE à Nancy

Le [taux officiel 2026 de la Métropole du Grand Nancy](../sources/france/fiscalite/taux-cfe-grand-nancy-2026.md) est de **29,65 %** en fiscalité professionnelle unique.

Avec la même base illustrative de 8 000 € :

```text
CFE : 8 000 € x 29,65 % = 2 372,00 €
Taxe additionnelle : 8 000 € x 1,12 % = 89,60 €
Frais de gestion : (2 372 € + 89,60 €) x 1 % = 24,62 €
Total arrondi : 2 486 €
```

La base de 8 000 € n'est pas la valeur locative du bureau simulé. Le taux de 29,65 % est documenté, mais l'impôt réel exige l'adresse, les locaux utilisés en N-2 et leur valeur locative. Il ne se calcule pas directement à partir du loyer.

### 10.3. Détail des 40 000 € de frais généraux

Le scénario de 40 000 € de frais généraux n'est plus un simple bloc. Il est illustré par la répartition suivante, à remplacer par les devis et dépenses réelles :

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

### 10.4. Coût annuel complet du scénario central

| Composante | Montant annuel |
| --- | ---: |
| Coût total employeur de l'équipe | 323 284 € |
| Loyer de 60 m² à 900 € par mois | 10 800 € |
| CFE illustrative à Nancy | 2 486 € |
| Autres frais détaillés ci-dessus | 40 000 € |
| **Coût annuel total** | **376 570 €** |

Le scénario conserve un objectif de bénéfice après IS égal à 10 % du CA HT :

- **CA HT nécessaire : 427 965 € par an**, soit **35 664 € par mois** ;
- bénéfice avant IS : **51 395 €** ;
- IS : **8 599 €** ;
- bénéfice après IS : **42 796 €** ;
- montant avec TVA à 20 % : **513 558 € TTC**.

Ce scénario est plus utile qu'un calcul du seul coût de personnel, mais il reste une estimation. Il ne tient pas compte des dépenses d'installation, du besoin en fonds de roulement ni de la fiscalité personnelle du dirigeant.

### 10.5. Sensibilité au loyer mensuel

| Loyer mensuel de 60 m² | Coût annuel total | CA HT nécessaire | Bénéfice après IS |
| --- | ---: | ---: | ---: |
| 650 €, exemple d'annonce | 373 570 € | **424 503 €** | **42 450 €** |
| 900 €, scénario central | 376 570 € | **427 965 €** | **42 796 €** |
| 1 200 €, hypothèse prudente | 380 170 € | **432 119 €** | **43 212 €** |
| 1 214 €, prix de l'annonce de 65 m² ramené à 60 m² | 380 338 € | **432 313 €** | **43 231 €** |

La formule utilisée reste : coût total annuel + loyer annuel + CFE illustrative + autres frais, puis application du taux réduit de 15 % jusqu'à 42 500 € de bénéfice et de 25 % au-delà.

**Le scénario central recommandé pour la discussion est donc un budget de 60 m² à 900 € par mois et un objectif d'environ 428 000 € de CA HT par an.** Le scénario à 650 € par mois conduit à une cible proche de 424 500 € HT. Il faut ensuite remplacer les hypothèses de loyer, de valeur locative et de frais par les documents réels.
