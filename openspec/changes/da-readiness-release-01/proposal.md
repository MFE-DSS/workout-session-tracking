# DA-READINESS-RELEASE-01 — qualification exacte QA

## Why

L'opérateur demande de qualifier la release QA après DA-READINESS-01, sans rouvrir le produit. Le parent frais est5f6ae2cce98ed2fb225d183dc78be3d4b7f518b2. La qualification en lecture seule est réalisée ; le profil d'attestation REL-03 historique ne décrit plus le QA SCI déjà activé. Compatibilité technique et permission de distribution restent indépendantes.

## What Changes

- Qualification binaire, fingerprint/stockage, EAS QA, backend et vrai décodeur propriétaire ; preuves privées, synthétiques uniquement.
- Trois verdicts distincts : compatibilité PASS_BOUNDED, distribution HOLD, physique NOT_RUN.
- Proposition d'un amendement borné des deux adaptateurs d'attestation REL-03, de leurs deux tests et des métadonnées documentaires du candidat. Aucun code appliqué : GO technique distinct encore requis.
- Installation de l'observateur et rafraîchissement des actes locaux OVH gardent une autorisation opérationnelle distincte. Aucun workflow dispatché ni OTA autorisée.

## Capabilities

### New Capabilities
- `release/qa-sci-runtime-observation` : proposition de profil explicite de release pour le runtime SCI déjà qualifié/activé ; le contrat2.0.0 historique reste inchangé.

### Modified Capabilities
Aucune SCI, mobile ou autorité scientifique. Les nouvelles exigences sont PROPOSED, non appliquées.

## Impact

Qualification : documentation seulement. Futur delta exact dans BUILD_AMENDMENT.md :5chemins de code/tests/configuration documentaire, sous GO distinct. Ni MISSION, ni BodyMap, ni writer, ni TIME-01, ni stockage, ni bundle scientifique, ni modèle de récupération. QA actif et APK conservés.
