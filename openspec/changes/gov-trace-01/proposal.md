## Why

Le pilote documented-muscle-exposure est livré mais sa destination dit non implémenté ; quatre liens du registre visent des changes archivés. Migration, livraison et état de release doivent rester distincts.

## What Changes

Trace optionnelle du seul pilote dans l'inventaire existant, reçus publics expurgés et rendu dérivé ; correction des quatre liens et du rappel GOV-MERGE. Voir BUILD_SCOPE figé sous docs/governance/gov-trace-01.

## Capabilities

### New Capabilities

Aucune.

### Modified Capabilities

- `mobile/feature-migration-map`: trace optionnelle, références et reçus par axe, rétrocompatibilité.

## Impact

Huit chemins exacts autorisés, aucune dépendance nouvelle. Non-goals : SCI, DATA, OPS, TIME-01, runtime, client, release, nouveau workflow et modification des 42 autres entrées. La validation certifie seulement une cohérence structurelle ; aucun acte ou observation OPS n'est inféré.
