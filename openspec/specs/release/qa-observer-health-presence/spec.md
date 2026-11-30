# release/qa-observer-health-presence Specification

## Purpose
Préserver la distinction entre absence de contrôle Docker Health et santé HTTPS, en acquérant une projection v3 bornée même lorsque Docker omet cette clé.

## Requirements

### Requirement: Acquire absent Docker Health without claiming health
Le collecteur v3 SHALL lire la présence de Health sans déréférencer une clé absente et SHALL représenter cette absence par null ; il SHALL conserver les autres refus et la sémantique v2.

#### Scenario: Docker has no Health key
- **WHEN** le Docker réel omet Health de State
- **THEN** la projection produit Health null sans inventer healthy ni imprimer les logs

#### Scenario: Existing Health status
- **WHEN** Docker fournit un Health avec Status
- **THEN** seul Status est projeté et les états non admis restent refusés
