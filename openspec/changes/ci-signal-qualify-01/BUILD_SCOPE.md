# Scope figé — CI-SIGNAL-QUALIFY-01
GO BUILD opérateur du 2 décembre 2026 : « oui go », en réponse au mandat PO CI-SIGNAL-QUALIFY-01 et à la demande explicite d'autorisation du correctif test-only.

Seul chemin de code autorisé : `tests/test_muscle_observed_load_worker.py` — fixture du témoin de sortie, sondes et régressions refus/cleanup. Autres chemins autorisés : documents de ce change OpenSpec et `docs/ci/ci-signal-qualify-01/` exclusivement.

Cause démontrée requise avant correctif. RLIMIT_CORE=0 seulement si son influence est démontrée. SIGXCPU strict ; test de timeout séparé. Aucun produit/CI/budget/dépendance modifié. HOLD si cause indéterminée ou élargissement nécessaire. La mesure postérieure ne prouve pas l'état historique du runner.

Baseline e2ca74c749a1655a0ffba4250ba64cae91399f35. Le reçu privé PREFLIGHT.private.json recense les worktrees et les trois SHA256. Aucune modification concurrente des trois sources trouvée. Worktree build/ci-signal-qualify-01 isolé ; copies tierces préservées.
