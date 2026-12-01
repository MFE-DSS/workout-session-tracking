## ADDED Requirements

### Requirement: Trace optionnelle sans backfill
L'inventaire SHALL accepter une trace optionnelle pour documented-muscle-exposure, sans changer les statuts de migration ni imposer de champ aux autres entrées.

#### Scenario: Entrée historique
- **WHEN** une entrée ne porte aucune trace
- **THEN** sa validation et son rendu historiques restent compatibles

### Requirement: Références publiques exactes
La trace SHALL résoudre des chemins relatifs exacts vers specs, changes et archives datées, sans réseau ni chemins privés.

#### Scenario: Mutation d'une référence
- **WHEN** un seul chemin est remplacé par un fichier absent dans une fixture
- **THEN** le validateur nomme REFERENCE_MISSING et la référence ; restaurer le chemin restaure le résultat initial

### Requirement: Reçus structurels et axes indépendants
Les reçus SHALL distinguer SHA déclaré, SHA observé et portée, avec une tête unique par axe/cible et aucun cycle. Leur validation SHALL NOT constituer une observation OPS ou une autorisation.

#### Scenario: Code livré sans release
- **WHEN** le code est livré mais aucune preuve de publication ou installation applicable n'existe
- **THEN** QA et installation restent HOLD ou UNKNOWN sans promotion implicite

#### Scenario: Preuve divergente
- **WHEN** SHA, document, portée, parent ou autorisation nécessaire divergent
- **THEN** le validateur refuse le reçu et ne produit pas de succès partiel

### Requirement: État courant dérivé
Le renderer SHALL dériver l'état du seul pilote depuis les reçus publics, sans le recopier dans le registre ni le YAML. La régénération historique SHALL être distinguée du delta GOV-TRACE-01.

#### Scenario: Successeur d'un reçu
- **WHEN** un reçu successeur valide est ajouté au même flux
- **THEN** seul ce flux dérivé change, sans édition des autres copies de statut
