# mobile/owner-consultation-window Specification

## Purpose
Borner les consultations Muscle Work de 7, 14 ou 28 jours par une observation serveur propriétaire fraîche, indépendante de l’horloge murale de l’appareil. Préserver les fenêtres explicites, les autorités scientifiques, l’isolation des comptes et la provenance des lectures précédentes.

## Requirements

### Requirement: Fresh owned consultation clock
Le GET propriétaire/auth/me SHALL conserver l'identité et émettre server_nowUTC de résolution milliseconde lors de sa réponse, sans mutation ni changement des tokens.

#### Scenario: Two independent observations
- **WHEN** le même propriétaire effectue deux GET à des instants serveur distincts
- **THEN** l'identité reste identique et les observations fraîches diffèrent sans écriture de base

### Requirement: Server-observed period boundary
Le consommateur SHALL construire les périodes7/14/28j depuis la seule observation serveur fraîche de la lecture propriétaire courante, en conserver la provenance et ne pas réinterpréter les fenêtres explicites.

#### Scenario: Device wall clock diverges
- **WHEN** l'appareil est en avance, en retard ou franchit minuit local
- **THEN** la fenêtre reflète l'instant serveur reçu et aucune borne locale n'est utilisée

#### Scenario: Missing or stale authority
- **WHEN** l'observation manque, est invalide, dépasse le délai admis ou appartient à une ancienne identité
- **THEN** aucun GET SCI n'est émis avec une date inventée et la lecture précédente conserve sa propre provenance

### Requirement: Independent requests and scientific authority
La ressource SHALL conserver les gardes de séquence/propriétaire/backend et le producteur SCI SHALL garder ses refus et son DTO inchangés.

#### Scenario: Late response after replacement
- **WHEN** une période ou un propriétaire est remplacé pendant la lecture
- **THEN** l'ancienne réponse ne remplace pas l'état courant et aucune mutation métier ou replay n'est créé

#### Scenario: Fine or mismatched clock boundary
- **WHEN** une observation propriétaire n'est pas représentable à la milliseconde ou une borne echoed diffère de la demande
- **THEN** le consommateur conserve unknown sans arrondir un instant ni confirmer une autre fenêtre

#### Scenario: Authorization exceeds the dispatch freshness bound
- **WHEN** le renouvellement normal d'accès retarde l'envoi au-delà de10s ou le GET SCI retourne401
- **THEN** aucune lecture tardive ou seconde lecture automatique SCI n'est émise
