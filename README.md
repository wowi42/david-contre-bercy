# David contre Bercy

## Pourquoi ce projet ?

**David contre Bercy** est un projet de recherche et de proposition politique pour construire une France favorable aux très petites et petites et moyennes entreprises (TPE/PME), à l’approche de l’élection présidentielle de 2027.

Il part d’un constat simple : les petites structures ne sont pas des grandes entreprises en miniature. Elles disposent de moins de temps, de trésorerie et de compétences administratives. Une règle qui est gérable pour un groupe disposant de juristes et de comptables peut devenir, pour elles, un obstacle à la création, à l’embauche ou à l’investissement.

Le projet cherche donc une voie précise : **rendre la règle publique plus simple sans réduire le système social, sans affaiblir les salariés, la concurrence, la santé et la sécurité, ni les finances publiques.** Les droits sociaux et le financement de la protection sociale ne sont pas des variables d’ajustement. Les tricheurs doivent restituer ce qu’ils ont indûment obtenu et être sanctionnés sur la base de preuves, avec une procédure contradictoire et un recours.

## Simulateur TPE/PME : où va votre argent ?

Le dossier [`simulateur/`](simulateur/) contient une application JavaScript qui calcule, du point de vue du dirigeant :

- le coût de chaque salarié, son net et le détail des cotisations ;
- les charges et impôts propres à l’entreprise, les sommes collectées pour des tiers et le total des reversements publics et sociaux ;
- la répartition du chiffre d’affaires, le compte de résultat simplifié, l’IS, la TVA, la CFE, la CVAE et la taxe sur les salaires.

Deux espaces distincts partagent le même scénario d’entreprise : **Situation actuelle** applique le droit 2026 ; **Avec le projet** applique séparément les hypothèses de *Stabiliser, produire, partager*. Cette seconde vue est une maquette paramétrique à bascule achevée, sans dividende de croissance : CSG unique, revalorisation du brut, cotisations retraite conservées et fiscalité du projet. Ses conventions, ses paramètres réglables et ses limites sont affichés dans l’application. La part locale d’IS n’est pas inventée lorsque son barème n’est pas renseigné. La vue Projet indique aussi les écarts annuels avec la situation actuelle pour les salaires, le coût employeur, les reversements et la fiscalité.

La situation actuelle utilise **Publicodes 1.10.4 et un instantané du modèle open source de l’Urssaf au 13 décembre 2026** (commit source `001ed3f`), avec les règles 2026. Le moteur du projet est indépendant et ne modifie pas ces règles officielles. Tout fonctionne dans le navigateur, sans serveur de calcul. Tous les paramètres sont synchronisés dans le fragment `#scenario=…` de l’URL et le bouton **Partager** copie ce lien : le fragment n’est pas envoyé au serveur, mais le destinataire du lien voit les montants partagés. La sauvegarde locale est facultative ; les scénarios et les hypothèses du projet peuvent aussi être importés et exportés en JSON.

L’habillage reprend la palette noir, blanc et jaune de [La France Humaniste](https://lafrancehumaniste.fr/), ainsi que ses couleurs secondaires. La police Poppins est auto-hébergée dans `simulateur/public/fonts/`, avec sa licence SIL Open Font License, pour éviter les requêtes vers un fournisseur de polices tiers.

Node.js LTS est nécessaire pour le développement et la construction :

```sh
cd simulateur
npm install
npm run dev
```

Pour produire et prévisualiser l’application statique :

```sh
npm run build
npm run preview
```

Le résultat est généré dans `simulateur/dist/`. Il s’agit d’un outil pédagogique indicatif, pas d’un logiciel de paie ou d’une liasse fiscale. Le périmètre et les sources sont détaillés dans l’application.

## Une vision en quatre transformations

1. **La proportionnalité** : chaque norme doit être évaluée selon son objectif, son coût pour les petites structures et les solutions moins contraignantes permettant d’atteindre le même but.
2. **La sécurité juridique** : une entreprise de bonne foi doit pouvoir obtenir une réponse claire avant d’agir, plutôt qu’une sanction après coup.
3. **La capacité économique** : la priorité est aussi la trésorerie, la formation, l’innovation, les garanties, les marchés et la transmission, pas seulement la réduction des formulaires.
4. **La preuve** : les résultats sont évalués sur l’emploi durable, la qualité du travail, les nouveaux entrants, les prix et la concurrence, et non sur les seuls discours ou le nombre de créations d’entreprises.

Le Small Business Act américain sert de point de comparaison, mais **il n’est pas copié tel quel**. Le projet s’appuie aussi sur le droit français et européen, les institutions existantes et les réalités du travail, des territoires et des relations entreprises-administration.

## La méthode en trois étapes

### 1. Rassembler les lois et les éléments de preuve

Le dépôt rassemble **90 sources** : textes américains, droit français de la commande publique et du travail, CRPA, directives européennes, Accord sur les marchés publics de l’OMC, règles sur les aides d’État, rapports officiels, données Insee/OECP et droit fédéral émirati du travail.

Les principales sources sont référencées dans [SOURCES.md](SOURCES.md), avec leur provenance, leur millésime et les documents restant seulement en ligne.

### 2. Convertir les sources en Markdown

Les documents sont convertis dans `markdown/`, sans remplacer les originaux. Les PDF sont convertis page par page ; les HTML et XML par analyseurs Python. Chaque conversion conserve le chemin du document d’origine et, pour les PDF, les numéros de page.

Le sommaire se trouve dans [markdown/README.md](markdown/README.md). Le manifeste `markdown/_MANIFEST.json` décrit chaque conversion.

### 3. Produire une proposition politique

Neuf documents structurent le travail :

- [Matrice de transposition du Small Business Act](analyse/matrice-transposition.md) : 23 mécanismes américains comparés aux règles françaises, européennes et OMC, avec les options possibles et les points à vérifier.
- [La France où il est simple d’entreprendre, d’embaucher et de grandir](analyse/proposition-vision-pme-tpe-france.md) : proposition complète pour 2027, avec mesures, calendrier, gouvernance, discipline budgétaire et indicateurs.
- [Chiffres sur les dirigeants de TPE/PME](analyse/chiffres-dirigeants-tpe-pme.md) : temps déclaré, complexité ressentie, trésorerie et isolement, avec échantillons et limites d’interprétation.
- [Ce qui pèse sur les dirigeants et les salariés de PME](analyse/poids-dirigeants-salaries-pme.md) : activité, trésorerie, rémunération, charge, santé, parole et formation, sans confondre les échantillons ni les années.
- [Quatre propositions concrètes](analyse/quatre-propositions-concretes.md) : Small Business Act, Bouclier Cyber, PEA-PME industriel, paiement à 30 jours et correction de bonne foi.
- [Comparaison du Code du travail France - Émirats arabes unis](analyse/comparaison-code-travail-emirats.md) : contrats, probation, horaires, congés, rupture, discipline et sanctions, sans copie mécanique du modèle émirati.
- [L'erreur doit se corriger, la violation doit se payer](analyse/grille-erreur-vs-regle.md) : critères de bonne foi, gravité, répétition, réparation et sanction, avec procédure écrite et recours.
- [Fiscalité des PME avec 300 000 € de CA](analyse/fiscalite-pme-exemple-300k-ca.md) : carte des prélèvements nationaux et locaux, exemple calculé, variantes et limites avant toute baisse d'impôts.
- [Simulation d'une société de gestion de copropriété](analyse/simulation-gestion-copropriete.md) : fiche de paie détaillée, coût employeur de six personnes, CPF, CSE, assurance chômage et réduction générale, loyer et CFE à Nancy, CA HT nécessaire pour 10 % de bénéfice après IS, calculé avec l'API publique de l'Urssaf.

La proposition comprend notamment un Small Business Act français, une règle des deux capacitaires dans la commande publique, le « test entreprises », le rescrit, le parcours pour le premier salarié, la simplification du travail, le paiement à 30 jours, l’innovation et l’évaluation publique.

## Ce que le projet défend  :  et ne défend pas

Le projet défend :

- des règles proportionnées aux capacités, sans créer un régime inférieur de protection pour les salariés de TPE ;
- une administration numérique qui réutilise les données déjà fournies, tout en maintenant une alternative humaine ;
- une commande publique accessible par l’allotissement, la proportionnalité et la transparence, sans quota obligatoire de 23 % ;
- l’usage des institutions existantes  :  Bpifrance, DAE, OECP, CCI/CMA, Conseil de la simplification  :  plutôt qu’une nouvelle agence par réflexe ;
- des expérimentations évaluées avant d’être généralisées, notamment les lots réservés aux jeunes entreprises innovantes.

Le projet ne propose pas :

- de supprimer les protections fondamentales : salaire minimum, congés payés, repos, non-discrimination, santé et sécurité, rémunération des heures supplémentaires ou motif réel et sérieux du licenciement ;
- de généraliser les marchés réservés, les attributions directes ou les préférences territoriales et de prix ;
- de promettre des baisses d’impôts ou des exonérations non financées ;
- de promettre une amnistie générale pour fraude, répétition ou atteinte aux droits des tiers : la correction de bonne foi ne supprime jamais l’obligation de réparer ;
- de copier les contrats à durée déterminée généralisés, les plafonds d’indemnisation ou les sanctions pécuniaires disciplinaires du droit émirati ;
- de mesurer le succès uniquement par la valeur des marchés attribués aux PME ou par le nombre d’immatriculations.

## Organisation du dépôt

```text
sources/
  etats-unis/              Textes, règlements et analyses américains
  france/                  Commande publique, travail, simplification, données
    france/fiscalite/      Fiscalité nationale et locale des entreprises
  emirats/                 Loi, amendements et règlement du travail
  cadre-international/     Directives, PME, aides d’État et OMC
markdown/                  Conversion des 90 sources en Markdown
analyse/
  matrice-transposition.md
  proposition-vision-pme-tpe-france.md
  poids-dirigeants-salaries-pme.md
  fiscalite-pme-exemple-300k-ca.md
  simulation-gestion-copropriete.md
  comparaison-code-travail-emirats.md
  grille-erreur-vs-regle.md
simulateur/                Application JavaScript autonome dans le navigateur
  index.html
  src/
  public/
  package.json
tools/
  convertir_sources.py
  requirements.txt
SOURCES.md                 Bibliographie détaillée
```

La collecte initiale date du **11 décembre 2026**. Les sources émiraties, fiscales et sociales, ainsi que les données sur les dirigeants, les salariés et la simulation de Nancy, ont été ajoutées ou vérifiées le **12 décembre 2026**.

## Régénérer les fichiers Markdown

Python et `venv` sont nécessaires. Depuis la racine du dépôt :

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r tools/requirements.txt
.venv/bin/python tools/convertir_sources.py
```

Le répertoire `.venv/` est ignoré par Git. Les conversions sont des aides à la recherche et à la rédaction : **le document d’origine fait toujours foi en cas d’écart**.

## Précautions juridiques et documentaires

- Les fichiers sont des instantanés et ne se mettent pas à jour automatiquement.
- Les fichiers émiratis en Markdown sont des extraits choisis, non des textes intégraux. Le PDF de la loi initiale comporte une traduction anglaise déclarée non officielle et un ancien plafond de durée du contrat modifié depuis. La version arabe prévaut ; la reproduction secondaire de l’amendement de 2024 est distinguée de la version active primaire.
- Les miroirs droit.org sont explicitement identifiés et datés ; les versions courantes de Légifrance restent à contrôler pour le droit en vigueur.
- Les rapports CRS et GAO sont des analyses, non des normes. Le guide « FAR Overhaul » ne remplace pas le FAR ni les déviations propres à chaque agence.
- Le taux américain de 23 % et les 25 % en montant observés pour les TPE/PME françaises dans le recensement 2024 ne sont pas directement comparables : définitions et périmètres diffèrent.
- La réserve américaine sur les *set-asides* dans l’OMC ne bénéficie pas à la France. Toute nouvelle réservation nécessite une revue des engagements de l’Union et des accords bilatéraux.

## Prochaines étapes

- transformer la proposition en projet de loi-cadre et en mesures réglementaires ;
- produire une étude d’impact juridique, économique et budgétaire ;
- vérifier les listes de couverture OMC de l’Union et les accords bilatéraux ;
- consulter entreprises, salariés, acheteurs, syndicats, CCI/CMA et collectivités ;
- définir les expérimentations, leurs indicateurs de départ et leurs conditions d’arrêt.

Le projet vise ainsi à passer d’une intuition politique  :  **une France qui redonne de la place aux TPE/PME**  :  à un programme démontrable, mesurable et compatible avec les droits de chacun.
