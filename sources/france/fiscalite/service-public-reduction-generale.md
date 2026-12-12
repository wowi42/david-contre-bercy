# Réduction générale dégressive unique de cotisations patronales en 2026

- Sources primaires : [Service-public, réduction générale dégressive unique (RGDU)](https://entreprendre.service-public.fr/vosdroits/F24542) et [Urssaf, réduction générale de cotisations](https://www.urssaf.fr/accueil/employeur/beneficier-exonerations/reduction-generale-cotisation.html).
- Consultation : 12 décembre 2026.
- Portée : extraits des règles publiées, pas reproduction intégrale des deux pages. Les téléchargements directs ont échoué sur erreur réseau et n'ont pas été conservés.

## Champ

La réduction concerne les employeurs pour les rémunérations de salariés titulaires d'un contrat de travail et pour lesquels ils cotisent à l'assurance chômage. Elle s'applique aux rémunérations inférieures à trois Smic, et non à l'ancien seuil unique de 1,6 Smic.

Le Smic brut mensuel de référence au 1er janvier 2026 est de **1 823,03 €**, soit 21 876,40 € sur l'année. Trois Smic correspondent à **5 469,09 € par mois**, ou 65 629,20 € par an, avant prise en compte des situations particulières et des heures supplémentaires ou complémentaires.

La réduction est maximale au niveau du Smic et dégressive. Elle est calculée sur la rémunération brute et couvre notamment :

- les cotisations maladie, maternité, invalidité et décès ;
- la vieillesse de base ;
- les allocations familiales ;
- le FNAL ;
- la contribution solidarité autonomie ;
- la retraite complémentaire obligatoire ;
- l'assurance chômage ;
- les accidents du travail et maladies professionnelles, dans la limite prévue.

La page précise aussi que la réduction sur les cotisations d'institutions de retraite complémentaire est plafonnée à 6,01 %.

## Coefficient pour une entreprise de moins de 50 salariés

La formule publiée est :

```text
Coefficient = Tmin + (Tdelta x [(1/2) x (3 x Smic annuel / rémunération annuelle brute - 1)] ^ P)

Tmin = 0,0200
Tdelta = 0,3781
P = 1,75
```

Le coefficient ne peut pas dépasser Tmin + Tdelta, soit 0,3981. Un seuil minimal de 2 % s'applique dans l'intervalle prévu par les textes. La formule exacte et ses paramètres de date, de salaire et de contrat doivent être vérifiés pour chaque situation.

L'exemple officiel pour un salarié rémunéré 3 500 € brut par mois, soit 42 000 € par an, aboutit à un coefficient de 0,0611 et une réduction de 2 566,20 € par an.

Pour 50 salariés et plus, la valeur Tdelta est de 0,3821, avec un maximum de 0,4021. Le taux de FNAL applicable change aussi selon l'effectif.

## Précautions pour la simulation

- Ne pas supprimer la réduction des salariés qui y sont éligibles en confondant le plafond de 1,6 Smic avec le plafond actuel de 3 Smic.
- Ne pas appliquer la réduction au gérant assimilé salarié si la documentation du modèle l'exclut.
- Ne pas appliquer le coefficient à l'impôt sur les sociétés : il concerne les cotisations patronales, pas l'IS.
- Vérifier séparément les cotisations avant allègement, le montant de la réduction et le coût net employeur.
- Vérifier le cumul avec d'autres exonérations, la convention collective et la situation réelle des contrats.
