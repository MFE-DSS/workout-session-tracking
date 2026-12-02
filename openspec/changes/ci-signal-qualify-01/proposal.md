# CI-SIGNAL-QUALIFY-01
## Why
La CI canonique 46724791156 a reçu SIGKILL(-9), au lieu du SIGXCPU(-24) strictement attendu du stub synthétique. Cause historique UNKNOWN ; le code produit est inchangé. GOV-TRACE-01 reste HOLD.
## What Changes
Instrumenter le stub et son parent dans un seul fichier de test. Reproduire sur la CI Linux existante, puis appliquer uniquement un durcissement justifié par l'expérience et conserver les assertions strictes. Séparer signal injecté et timeout supervisé.
## Capabilities
Aucune capacité produit ni contrat canonique modifié ; skip_specs: true pour ce delta test-only.
## Non-goals
Aucun produit, budget, dépendance, workflow, SCI, TIME-01, OPS, DATA, release ou runtime modifié. Pas de relaxation, skip, retry silencieux ni nouveau déploiement.
