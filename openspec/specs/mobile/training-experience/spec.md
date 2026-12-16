# mobile/training-experience Specification

## Purpose
Préserver la continuité Programmes → Séance → Réalisation → Mémoire → Suite admissible dans la présentation Carnet, sans déplacer les autorités de commande, de temps, de provenance ou de permission. Les preuves techniques, visuelles et physiques conservent des verdicts distincts.

## Requirements

### Requirement: Continuité du même objet d'entraînement
L'interface SHALL préserver les identités canoniques propriétaire, séance, exercice, série et révision entre Programmes, saisie, reçu et mémoire. Elle SHALL NOT imposer une étape de navigation avant chaque série.

#### Scenario: Reprendre une séance propriétaire
- **WHEN** une séance propriétaire connue est disponible
- **THEN** Reprendre SHALL appeler le callback existant et SHALL NOT émettre START.

### Requirement: Saisie et niveaux de preuve distincts
L'interface SHALL distinguer consigne, brouillon, pending local, livraison incertaine, ACK, relecture confirmée et refus par du texte et des indices non chromatiques. Elle SHALL NOT promouvoir un reçu en état courant relu.

#### Scenario: Lire le journal pendant pending
- **WHEN** la preuve disponible est seulement locale et en attente
- **THEN** le journal SHALL conserver cette qualification et SHALL NOT afficher une relecture confirmée.

#### Scenario: Livraison inconnue
- **WHEN** la livraison ou un résultat de départ est UNKNOWN
- **THEN** la vérification SHALL récupérer l'intention existante sans créer une deuxième identité de commande.

### Requirement: Valeurs typées et permissions préservées
L'interface SHALL conserver kind, unité et contexte de charge et utiliser les permissions existantes. Elle SHALL NOT inférer une masse totale machine ou une éligibilité depuis une sélection visuelle.

#### Scenario: Grande fonte pendant la saisie
- **WHEN** la fonte atteint200% et que l'IME natif est ouvert
- **THEN** valeur active, unité, série et action disponible SHALL rester accessibles par reflow et défilement sans troncature sémantique.

### Requirement: Mémoire qualifiée et prochaine décision disponible
L'interface SHALL conserver dates réelles, estimations et ajustements, versions, inconnus et accès aux sources. Elle SHALL NOT inventer de recommandation ou de récupération.

#### Scenario: Historique insuffisant
- **WHEN** un fait courant ou une comparaison qualifiée manque
- **THEN** la vue SHALL exposer cette limite et SHALL NOT afficher zéro ou un jugement de progression à sa place.

### Requirement: Migration bornée de la présentation
Le parcours central SHALL utiliser une famille de présentation admise unique. Les références V1 historiques SHALL rester inchangées et chaque composant déprécié SHALL avoir des consumers et conditions de retrait nommés.

#### Scenario: Référence historique verrouillée
- **WHEN** un nouveau consumer remplace une présentation V1
- **THEN** son amendement et ses nouvelles références SHALL être admis séparément sans réécrire la baseline ancienne pour forcer un résultat vert.

### Requirement: Séparation des temporalités et de la permission
L'interface SHALL distinguer repos prescrit, durée observée et permission actuelle de continuer. Un timer de présentation SHALL NOT devenir une autorité.

#### Scenario: Prescription sans durée observée
- **WHEN** la prescription annonce90s mais aucune observation de repos n'est fournie
- **THEN** la durée observée SHALL rester inconnue et l'expiration d'une démonstration SHALL NOT accorder WORK.

### Requirement: Vérification et réessai conservent leur intention
Une vérification d'intention SHALL rester distincte d'un réessai de lecture. Les contrôles de scénario SHALL rester hors produit.

#### Scenario: Réessai indisponible
- **WHEN** la lecture échoue après un réessai
- **THEN** l'état SHALL rester conservateur sans devenir liste vide, séance connue ou reçu confirmé depuis le seul toucher.

### Requirement: Fixture et boucle principale explicites
Les preuves SHALL nommer série, fait source et chronologie. La recette de compréhension SHALL mesurer la boucle principale sans aide orale indépendamment des tests techniques.

#### Scenario: Même valeur sur une autre série
- **WHEN** une valeur numériquement identique appartient à un autre set
- **THEN** elle SHALL NOT compter comme le même fait retrouvé ni autoriser sa recopie automatique.

### Requirement: Admission séparée des nouvelles références Carnet
Le banc SHALL comparer les14scénarios Linux normaux nominatifs après acceptation humaine explicite et génération dans le renderer épinglé. Il SHALL préserver les77contrôles historiques. Le fichier de test additionnel SHALL être exclusivement `clients/mobile/visual-contract/visual.spec.ts`.

#### Scenario: Consumer absent de la garde
- **WHEN** un consumer normal Carnet est manquant, dupliqué ou inattendu dans la couverture
- **THEN** le contrôle SHALL refuser cette couverture sans ignorer le consumer.

#### Scenario: Editing sans préparation
- **WHEN** l'état Editing n'a pas reçu17,5 et9, avec focuscharge et unité conservée
- **THEN** le banc SHALL refuser son admission visuelle sans exécuter de commande métier.

#### Scenario: Référence absente ou non acceptée
- **WHEN** la référence ou ses métadonnées d'acceptation manquent ou divergent, même avec une image présente
- **THEN** la comparaison officielle SHALL échouer et SHALL NOT créer automatiquement une baseline.

#### Scenario: Faux témoin Linux200
- **WHEN** un des deux anciensIDs -200 est proposé à l'admission
- **THEN** le banc SHALL le refuser comme NOT_ADMITTED et conserver ses preuves archivées ; aucune fonte native ne SHALL en être déduite.

#### Scenario: Observations natives séparées
- **WHEN** les observations natives1,786 et2,143 sont consultées
- **THEN** leur provenance et leurs limites SHALL rester explicites, distinctes des14baselines Linux normales et de toute acceptation physique.
