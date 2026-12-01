## Context

Scope et plan acceptés, GO BUILD explicite reçu le1décembre2026. Base0419247. Sources : docs/governance/gov-trace-01/BUILD_SCOPE.md et SOURCE_PINS.json. L'acte exact est BUILD_AUTHORIZATION.json.

## Goals / Non-Goals

Corriger la chaîne pilote sans registre concurrent ni machine d'états globale ; aucune modification d'autorité scientifique, de donnée ou de runtime. Ne pas anticiper une release.

## Decisions

Champ traceability facultatif, résolution de fichiers publics root-relative, tête unique par axe/cible de reçus conservés. Observed SHA et declared SHA distincts, portée d'attestation explicite. UNKNOWN/HOLD admis ; pas de promotion documentaire en observation live. Rendu courant dérivé uniquement du paquet de reçus.

## Risks / Trade-offs

La cohérence de documents falsifiés entre eux ne prouve pas une observation réelle. La revue humaine et les gates REL03 restent indépendantes. Les neuf copies locales du registre sont préservées ; seul un patch canonique borné est livré.

## Migration Plan

Aucun backfill sur les42 ; séparer le diff de régénération historique40/153→43/173 de l'ajout du pilote. La spec canonique ne sera synchronisée que par archive du delta après livraison.
