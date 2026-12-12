# Taux de cotisation foncière des entreprises dans la Métropole du Grand Nancy en 2026

- Source primaire : [DGFiP et collectivites-locales.gouv.fr, *Taux de fiscalité directe locale votés en 2026 par les EPCI à fiscalité propre*](https://www.collectivites-locales.gouv.fr/files/files/Etudes-et-statistiques/Taux%20de%20fiscalit%C3%A9%20directe%20locale%20vot%C3%A9s%20par%20les%20collectivit%C3%A9s/2026/Taux_2026_EPCI.xlsx).
- Fichier source : `Taux_2026_EPCI.xlsx`, données arrêtées au 31 juillet 2026.
- Consultation et extraction : 12 décembre 2026.
- Portée : ligne de la Métropole du Grand Nancy, pas reproduction du fichier national. Le classeur n'est pas archivé ici, seulement la ligne lue et sa signification.

## Ligne extraite

| Champ | Valeur |
| --- | --- |
| Code département | 54 |
| SIREN de l'EPCI | 245400676 |
| Libellé | MET DU GRAND NANCY |
| Forme juridique | CU |
| Taux voté Taxe d'habitation sur les résidences secondaires | 20,94 % |
| Taux voté Taxe sur le foncier bâti | 9,65 % |
| Taux voté Taxe sur le foncier non bâti | 13,70 % |
| **Taux voté Cotisation Foncière des Entreprises, FPU** | **29,65 %** |
| Taux FPA ou FPZ hors zone | Non renseigné dans la ligne |
| Taux FPZ dans la zone | Non renseigné dans la ligne |
| Taux FEU | Non renseigné dans la ligne |

Le fichier indique que FPU signifie « Fiscalité Professionnelle Unique ». Le taux de 29,65 % est retenu dans la colonne correspondante, et non dans celles du foncier bâti ou non bâti.

## Exemple de calcul utilisé dans la simulation

La base de 8 000 € est une **hypothèse pédagogique**, et non la valeur locative d'un bureau identifié à Nancy :

```text
CFE : 8 000 € x 29,65 % = 2 372,00 €
Taxe additionnelle : 8 000 € x 1,12 % = 89,60 €
Frais de gestion : (2 372,00 € + 89,60 €) x 1 % = 24,62 €
Total arrondi = 2 486 €
```

Le taux communal ou intercommunal ne suffit pas à déterminer l'impôt réel. Il faut l'adresse, les locaux occupés en N-2, leur valeur locative, les exonérations éventuelles et l'avis de CFE.
