# muscle-resource-instrument Specification

## Purpose
Permettre au propriétaire d'explorer dans ConnectedApp son travail musculaire documenté, ses faits et leurs sources depuis le BodyMap canonique, sans inférer de récupération et sans modifier la préparation MISSION ou ses commandes.

## Requirements

### Requirement: Explicit native authority
Le consommateur SHALL rester non appliqué avant GO BUILD natif explicite et SHALL conserver le G1 artistique sans l’assimiler à des pixels acceptés.

#### Scenario: Preparation mandate received
- **WHEN** le mandat demande le scope et précise GO natif non accordé
- **THEN** seuls proposition/plan/sources sont préparés, sans écran ou code produit

### Requirement: Owned negotiated read
Le lecteur SHALL employer le GET canonique, son en-tête, AuthSession et la fenêtre UTC demandée ; il MUST rejeter une réponse d’une autre identité ou origine backend.

#### Scenario: Owner changes during response
- **WHEN** A est en vol puis une identitéB devient active
- **THEN** aucune donnéeA n’est peinte ou conservée dans le lecteurB

#### Scenario: Incompatible response
- **WHEN** propriétaire, version, fenêtre, forme ou identité effective contredit la demande
- **THEN** la réponse n’est pas adoptée comme lecture actuelle et n’est pas réparée localement

### Requirement: One interactive canonical BodyMap instrument
Le consommateur SHALL employer une seule fenêtre anatomique canonique et un index tactile des11zones, avec sélection/lecture/profondeur dans le même instrument.

#### Scenario: Zone selected
- **WHEN** une zone supportée est sélectionnée dans l’index
- **THEN** la caméra canonique, le relevé et les preuves associés changent ensemble sans nouveau tracé ni score

### Requirement: Preserve P07 and unrepresented dimensions
Le consommateur SHALL garder15dimensions,11zones BodyMap et les3dimensions non représentées accessibles séparément ; posterior MUST rester une union sans crédit scalaire.

#### Scenario: Overlapping posterior contribution
- **WHEN** une clé de série contribue à hamstrings et glutes
- **THEN** elle ne figure qu’une fois dans la mémoire posterior et aucun crédit agrégé n’est calculé

#### Scenario: Unrepresented dimension
- **WHEN** anterior_delts, adductors ou hip_flexors est choisi
- **THEN** les faits et causes restent explorables sans nouvelle caméra anatomique

### Requirement: Separate quantity and quality
Le consommateur SHALL présenter les quantités et bornes du producteur, distinctement du statut global et de la qualification temporelle.

#### Scenario: Unknown quantity with inspectable facts
- **WHEN** des faits sont reçus mais documented_sets est null
- **THEN** la quantité reste inconnue, sans compter les cartes pour fabriquer un total

#### Scenario: Minimum supplied
- **WHEN** une quantitéN et MINIMUM sont fournis
- **THEN** la lecture indique au moinsN sans conclure à une complétude historique réelle

#### Scenario: Missing qualified date
- **WHEN** last_qualified_observation est null
- **THEN** aucune date n’est déduite du maximum des timestamps inspectés

### Requirement: Inspect exact evidence
Le consommateur SHALL permettre exercice → occurrence/série → sources, avec identités, contexte de charge, révisions et qualité temporelle conservés.

#### Scenario: Typed equipment setting
- **WHEN** une série porte MACHINE_DISPLAY_KG ou PER_IMPLEMENT
- **THEN** son réglage garde ce contexte sans conversion en masse totale

### Requirement: Preserve previous reading honestly
Le consommateur SHALL distinguer capture précédente, fenêtre et identité, sans convertir les erreurs en EMPTY ou les inconnus en zéro.

#### Scenario: Refresh unavailable
- **WHEN** réseau/timeout/503 empêche la nouvelle lecture
- **THEN** une précédente admissible reste explicitement datée avec son ancienne fenêtre et MISSION reste navigable

#### Scenario: Refused request
- **WHEN**401/406/422 est reçu après les mécanismes auth existants
- **THEN** reconnexion/contrat/fenêtre refusée est rendu explicitement, sans mutation métier ni correction silencieuse

### Requirement: Preserve mission continuity
Le parcours SHALL revenir à MISSION sans démonter sa préparation, modifier son allocation, son journal, TIME-01 ou ses commandes.

#### Scenario: Explore then return
- **WHEN** l’utilisateur ouvre la mémoire depuis Préparer et revient
- **THEN** le même contexte MISSION/préparation est conservé, sans START/SET/FINISH

### Requirement: Real native proof and pixel gate
La livraison SHALL fournir la preuve ConnectedApp Android360/480dp et grande fonte, sources et accessibilité exécutée, puis obtenir les pixels avant commit UI.

#### Scenario: Proof cannot run on existing bench
- **WHEN** le banc est indisponible ou exige un nouveau binaire non autorisé
- **THEN** NATIVE_PROOF reste HOLD sans substitution d’une maquette navigateur ou d’une certification physique
