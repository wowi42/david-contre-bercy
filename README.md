# David contre Bercy

Base documentaire et proposition politique pour une France favorable aux TPE/PME : adaptation du **Small Business Act américain**, commande publique, financement, innovation, droit du travail et simplification administrative.

Le dépôt contient un corpus de sources et leurs conversions Markdown, une matrice comparative et une proposition pour l’élection présidentielle de 2027. Il ne contient pas encore de projet de loi ni de traduction annotée.

## Accès rapide

- [Proposition politique TPE/PME pour 2027](analyse/proposition-vision-pme-tpe-france.md) : vision, mesures, calendrier, financement et indicateurs.
- [Matrice de transposition en France](analyse/matrice-transposition.md) : 23 mécanismes comparés, options, contraintes juridiques et feuille de route.
- [Corpus converti en Markdown](markdown/README.md) : 47 documents avec provenance et numéros de page.
- [Index détaillé des sources](SOURCES.md) : provenance, millésime, liens officiels et documents non archivés.
- [Small Business Act consolidé](sources/etats-unis/legislation/small-business-act-consolide-2026.pdf) : version GPO incorporant les modifications jusqu’à la Public Law 119-83 du 13 avril 2026.
- [An Overview of Small Business Contracting](sources/etats-unis/analyses/crs-r45576-version35-2026-07-21-small-business-contracting.pdf) : synthèse du Congressional Research Service du 21 juillet 2026.
- [United States Code, titre 15, chapitre 14A](sources/etats-unis/legislation/uscode-2024-titre15-chapitre14a.html) : version HTML de l’édition 2024.
- [Code de la commande publique](sources/france/legislation/code-commande-publique-edition-2026-12-04-miroir-droit-org.pdf) : édition miroir du 4 décembre 2026, à contrôler contre [la version courante de Légifrance](https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000037701019/).

## Organisation du corpus

- `sources/etats-unis/histoire/` : textes de 1953 et de 1958 publiés dans les *Statutes at Large*.
- `sources/etats-unis/legislation/` : Small Business Act, Small Business Investment Act et Regulatory Flexibility Act.
- `sources/etats-unis/reglementation/` : règlements SBA de l’eCFR, partie 19 du FAR et clauses 52.219.
- `sources/etats-unis/analyses/` : rapports du Congressional Research Service et guide de déviation du FAR, distincts des textes normatifs.
- `sources/france/` : droit français de la commande publique et du travail, simplification administrative, données et guides.
- `sources/cadre-international/` : directives européennes, définition européenne des PME, aides d’État et Accord sur les marchés publics de l’OMC.
- `markdown/` : conversion du corpus en Markdown, avec provenance et pages d’origine.
- `analyse/` : matrice comparative, proposition politique et cadre d’évaluation.
- `tools/` : script reproductible de conversion et dépendance Python.

Le corpus comporte **47 fichiers sources locaux**, auxquels s’ajoutent leurs conversions Markdown et les analyses. La collecte et la consultation des sources datent du **11 décembre 2026**.

## Points de lecture

La loi de 1953 a créé la Small Business Administration. Le Small Business Act autonome résulte de la refonte de 1958, Public Law 85-536. Les deux textes historiques sont donc conservés.

Pour la commande publique, les principaux mécanismes à étudier sont les objectifs annuels d’attribution, la « règle des deux » (*Rule of Two*), les marchés réservés totaux ou partiels, les attributions directes, les plans de sous-traitance, les critères de taille par secteur et le rôle opérationnel de la SBA. Ils ne figurent pas tous dans la loi elle-même : il faut lire conjointement le titre 15 de l’United States Code, le titre 13 du CFR et la partie 19 du FAR.

Pour une adaptation française, ces mécanismes devront être comparés au Code de la commande publique, aux directives 2014/23/UE, 2014/24/UE et 2014/25/UE, ainsi qu’à l’Accord sur les marchés publics de l’OMC et à ses engagements de couverture.

## Précautions

- Les fichiers sont des instantanés ; ils ne se mettent pas à jour automatiquement.
- Les sources officielles sont privilégiées. Les miroirs droit.org sont explicitement identifiés et datés ; les versions en ligne de Légifrance restent à contrôler pour le droit en vigueur.
- Une compilation du GPO incorpore des amendements mais ne constitue pas une nouvelle loi. Les *Statutes at Large*, l’United States Code et les textes modificatifs restent nécessaires à l’analyse juridique.
- Les rapports CRS et GAO sont des analyses, non des textes normatifs. Le guide « FAR Overhaul » décrit un modèle de déviation et ne remplace ni le FAR ni les éventuelles déviations adoptées par chaque agence.
- Les documents disponibles uniquement en ligne et les téléchargements refusés par les serveurs sont explicitement signalés dans [SOURCES.md](SOURCES.md).
