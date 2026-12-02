# Scope figé — CI-SIGNAL-QUALIFY-01
GO BUILD opérateur du 2 décembre 2026 : « oui go », en réponse au mandat PO CI-SIGNAL-QUALIFY-01 et à la demande explicite d'autorisation du correctif test-only.

Seul chemin de code autorisé : `tests/test_muscle_observed_load_worker.py` — fixture du témoin de sortie, sondes et régressions refus/cleanup. Autres chemins autorisés : documents de ce change OpenSpec et `docs/ci/ci-signal-qualify-01/` exclusivement.

Cause démontrée requise avant correctif. RLIMIT_CORE=0 seulement si son influence est démontrée. SIGXCPU strict ; test de timeout séparé. Aucun produit/CI/budget/dépendance modifié. HOLD si cause indéterminée ou élargissement nécessaire. La mesure postérieure ne prouve pas l'état historique du runner.

Baseline e2ca74c749a1655a0ffba4250ba64cae91399f35. Le reçu privé PREFLIGHT.private.json recense les worktrees et les trois SHA256. Aucune modification concurrente des trois sources trouvée. Worktree build/ci-signal-qualify-01 isolé ; copies tierces préservées.


## Amendement opérateur distinct — 2 décembre 2026
L'acte `OPERATOR_AMENDMENT.json` admet le résultat UNKNOWN borné et autorise la livraison diagnostique du code exact7d67d6c, empreinte test7571b7620bd4431106e7473858c76f84d4acad3c72f0c18e1120ce81284d3a01. Il lève exclusivement le critère de cause historique démontrée pour cette livraison. Le texte initial ci-dessus reste le témoin de l'autorisation initiale, pas une condition silencieusement effacée.

La cause reste UNKNOWN et le risque causal OPEN_UNKNOWN. Aucun CORE=0 ou correctif causal n'est autorisé par cette admission. Les documents associés peuvent être livrés ; le code test reste bit-identique au candidat accepté. Tous les autres gates de GOV-MERGE-01, les assertions et les refus restent obligatoires sur le véritable HEAD. Nouveau SIGKILL : STOP/investigation et conservation, jamais retry automatique. Aucun élargissement OPS/DATA/RELEASE ni qualification SCI.
