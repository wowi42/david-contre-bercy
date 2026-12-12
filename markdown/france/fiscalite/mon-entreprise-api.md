# API REST de simulation - Mon entreprise, Urssaf

- Source primaire : [documentation officielle de l'API](https://mon-entreprise.urssaf.fr/d%C3%A9veloppeur/api).
- Spécification : [OpenAPI](https://mon-entreprise.urssaf.fr/api/v1/openapi.json).
- Consultation : 12 décembre 2026.
- Portée : extraits de la documentation lue sur le site, pas reproduction intégrale des règles du moteur. Le téléchargement HTML ne contenait qu'une enveloppe JavaScript et n'a pas été conservé.

## Accès et modèles

L'API REST est ouverte et ne nécessite pas d'authentification. La racine utilisée est `https://mon-entreprise.urssaf.fr/api/v1`.

Trois modèles de règles sont proposés :

- `/evaluate` pour le modèle historique `modele-social` ;
- `/modeles/as/evaluate` pour les dirigeants assimilés salariés ;
- `/modeles/ti/evaluate` pour les travailleurs indépendants.

La requête est un `POST` avec deux paramètres principaux :

- `expressions`, les règles à calculer ;
- `situation`, les données de la simulation.

Les règles peuvent être consultées avec :

- `/rules` et `/rules/{rule}` pour `modele-social` ;
- `/modeles/as/rules` et `/modeles/as/rules/{rule}` pour les assimilés salariés ;
- `/modeles/ti/rules` et `/modeles/ti/rules/{rule}` pour les travailleurs indépendants.

## Exemple officiel

La spécification donne notamment l'exemple suivant pour un salarié :

```json
{
  "situation": {
    "salarié . contrat . salaire brut": {
      "valeur": 4200,
      "unité": "€/mois"
    },
    "salarié . contrat": "'CDI'"
  },
  "expressions": [
    "salarié . rémunération . net . à payer avant impôt"
  ]
}
```

Pour un dirigeant assimilé salarié, elle donne cet exemple :

```json
{
  "situation": {
    "assimilé salarié . rémunération . totale": "50000 €/an"
  },
  "expressions": [
    "assimilé salarié . rémunération . nette . après impôt"
  ]
}
```

## Paramètres et précautions

La situation `date` permet une simulation avec une législation antérieure. Le résultat `missingVariables` signale les règles absentes de la situation pour lesquelles une valeur par défaut a été utilisée. Il permet donc de repérer les hypothèses à préciser au lieu de lire le résultat comme un décompte exhaustif.

Les règles taguées comme expérimentales peuvent évoluer sans changement de version majeure et doivent être vérifiées avant réutilisation. Le résultat peut comporter un objet `warnings`.

Deux paramètres doivent notamment être retrouvés lorsque c'est nécessaire :

- `établissement . commune . taux versement mobilité` ;
- `établissement . taux ATMP . taux collectif`.

Pour reproduire une simulation, la documentation recommande de choisir le simulateur, de consulter la section « Réutiliser ce calcul » de la donnée voulue, puis de reprendre la règle et la situation indiquées.

## Limites du modèle salarié

Le simulateur salarié précise que les conventions collectives et de nombreuses aides ne sont pas intégrées. Les résultats sont indicatifs et ne remplacent pas les décomptes de l'Urssaf, de l'administration fiscale ou des autres organismes.

Le simulateur dirigeant de SAS(U) couvre l'IS et non l'option pour l'IR. Il indique aussi que le dirigeant assimilé salarié ne paie pas de cotisation chômage et ne bénéficie pas de la réduction générale dégressive unique.
