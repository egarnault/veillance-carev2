# CLAUDE.md — Veillance

Contexte et règles pour travailler sur ce dépôt. Source : brochure interne
`Veillance_Support_Commercial.pdf` (support commercial v1.0, juillet 2026, Eliad Garnault).

## Le projet en une phrase

Veillance est un capteur radar (ondes millimétriques) fixé au plafond qui détecte
automatiquement les chutes de personnes âgées — en EHPAD/résidences et à domicile — sans
caméra, sans micro et sans rien à porter, et alerte en quelques secondes.

## Ce que le produit fait vraiment (à respecter dans tout texte produit)

- **Ce n'est pas un produit de prévention des chutes, c'est un produit de réduction du temps
  au sol.** On ne réduit pas le nombre de chutes, on réduit le délai entre la chute et sa
  découverte. C'est la distinction centrale de tout le discours produit — ne jamais la brouiller.
- Aucune image ni son produits : le capteur mesure des mouvements par ondes radio, pas de flux
  vidéo, pas d'objectif.
- Rien à porter (pas de bracelet/médaillon à activer), fonctionne dans le noir, traverse
  certains obstacles (rideau, paravent, porte entrouverte), détection automatique sans action
  de la personne.
- Technologie sous-jacente : radar de type Vayyar. Le fournisseur définitif n'est pas arrêté —
  ne jamais l'affirmer comme figé dans un texte destiné à un client.

## Deux cibles, deux discours différents

1. **EHPAD / résidences seniors (B2B)** — cycle long, décision collective (directeur
   d'établissement, directeur de territoire, médecin coordonnateur, IDEC, soignants, familles/CVS).
   Angle : réduction du risque contentieux, temps au sol, fiabilité clinique, taux de port réel
   des bracelets existants.
2. **Particuliers / familles (B2C)** — cycle court, achat émotionnel. L'acheteur (souvent un
   enfant, 45-65 ans) n'est presque jamais l'utilisateur (le parent). Deux discours dans la même
   conversation :
   - Pour l'aidant : tranquillité d'esprit.
   - Pour la personne âgée : **le vrai levier n'est pas la sécurité, c'est "rester chez soi
     plus longtemps"**. Ne jamais présenter le produit comme un outil de surveillance pour ce
     public — c'est un outil de maintien à domicile.

## Trois phrases interdites (jamais dans un texte produit ou marketing)

- « Notre solution détecte 100 % des chutes. » — faux, aucune technologie n'y arrive.
- « Ça va vous permettre de réduire votre personnel. » — contraire à ce qu'un directeur
  d'établissement veut entendre.
- « C'est comme une caméra mais en mieux. » — le mot caméra déclenche un rejet RGPD/dignité ;
  à utiliser uniquement pour dire ce que Veillance n'est *pas*.

## Chiffres clés (à vérifier avant réutilisation — sources : Santé publique France mars 2026,
HAS, Assurance maladie, CNSA, DREES)

- 1,5 à 1,7 chute par résident et par an en EHPAD/résidence autonomie
- 174 824 hospitalisations liées à une chute chez les 65 ans et +, sur un an (+20,5 % vs 2019)
- 2 Md€ de coût annuel des chutes pour la collectivité, dont 1,5 Md€ pour l'Assurance maladie
- 9 000 € coût moyen d'une hospitalisation pour fracture du col du fémur
- 25 % de décès dans les 12 mois suivant une fracture du col du fémur
- 2 heures au sol : seuil au-delà duquel le risque de rhabdomyolyse impose un bilan biologique
- 16 à 30 résidents par soignant la nuit (vs ~3 pour 10 le jour)
- Parmi les personnes restées plus d'une heure au sol après une chute, la moitié décède dans
  les six mois (chiffre fort, à utiliser une seule fois par conversation commerciale, jamais en
  ouverture)
- Marché France : ~7 500 EHPAD pour ~595 000 lits
- Repères de prix marché : téléassistance classique 15-30 €/mois, téléassistance avec détection
  automatique de chute 25-45 €/mois, offre mobile GPS 25-50 €/mois

Ne jamais présenter un chiffre non vérifié comme acquis dans un contenu public (site, brochure
externe). En cas de doute, formuler au conditionnel.

## Positionnement concurrentiel — règles

- Ne jamais dénigrer un concurrent. Comparer des périmètres (ce que couvre chaque solution),
  jamais des qualités.
- Ne jamais attaquer la technologie radar elle-même face à un concurrent radar (ex. Vayyar Care) —
  ce serait attaquer notre propre socle. Se différencier sur le prix, l'accompagnement et la
  proximité locale.
- Familles de solutions concurrentes à connaître : médaillon/bracelet d'appel, détecteur de
  chute porté (accéléromètre), caméra + vision par ordinateur, sol connecté (ex. Tarkett
  FloorInMotion), capteurs optiques infrarouges (ex. Telegrafik Otono-me), radar concurrent
  (Vayyar Care via intégrateurs).
- Nos avantages réels à mettre en avant : aucune image produite, rien à porter (couvre les
  résidents désorientés), proximité et taille (structure de deux personnes, réactivité locale).
- Faiblesses à assumer honnêtement si demandé : aucune référence client à ce stade, produit non
  finalisé, petite structure (2 personnes) — toujours répondre avec transparence, jamais en
  éludant.

## Ton et registre

- Le produit est **en construction**, porté par deux étudiants (Eliad Garnault, contact
  egarnault@gmail.com, 06 07 76 39 94). Ne jamais laisser entendre que le produit est
  commercialement disponible ou testé à grande échelle — dire "en construction", "en cours de
  validation", jamais "prouvé" ou "certifié" sans nuance.
- Vocabulaire à privilégier : "détection", "capteur", "radar", "alerte", "temps au sol",
  "maintien à domicile/en autonomie". Éviter "surveillance" et "caméra" sauf pour les exclure
  explicitement.
- Le site est un site vitrine grand public, pas le support commercial interne (celui-ci reste
  confidentiel — ne jamais publier le contenu de `Veillance_Support_Commercial.pdf` tel quel,
  notamment les scripts d'objection et les infos internes de pricing/financement).

## Stack et conventions de travail sur ce dépôt

- Le site est reconstruit **à partir de zéro en HTML/CSS/JS statique**, sans framework ni étape
  de build, pour rester simple à faire évoluer par itérations conversationnelles rapides.
  L'ancienne stack React/TanStack Start/Tailwind/shadcn a été abandonnée (elle reste visible
  dans l'historique git sur `main` si besoin de la consulter).
- Un seul point d'entrée `index.html` avec `styles.css` et `script.js` à côté, sauf besoin
  explicite de pages séparées.
- Pas de dépendances externes (CDN, npm) sauf demande explicite — le site doit s'ouvrir tel quel
  dans un navigateur.
- Toujours travailler sur une branche dédiée (jamais directement sur `main`), committer
  localement, et ne **jamais pousser (`git push`) sans confirmation explicite de l'utilisateur**
  — il veut relire les modifications avant tout push.
