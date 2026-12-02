# CI-SIGNAL-QUALIFY-01 — plan d'exécution inline
Spec : BUILD_SCOPE.md et mandat PO autorisé. Baseline e2ca74c. Aucun changement produit.
### Task 1: Diagnostic borné
Préserver le rouge historique, enregistrer GO et sources, instrumenter uniquement le stub et parent. Exécuter check_scope avant les tests locaux, ciblé puis broad applicable. Publier une PR de diagnostic sur la CI Linux existante, sans merge ni durcissement anticipé.
Expected: données de phase et kill/wait lisibles, signaux stricts conservés ; cause inconnue reste HOLD.
### Task 2: Reproduction et réparation conditionnelle
Lire la CI Linux réelle. Séparer mécanisme expérimental démontré et cause historique. Appliquer le durcissement minimal seulement après preuve, RED→GREEN et timeout distinct. Si preuve insuffisante, conserver HOLD et ne pas livrer de correctif de convenance.
Expected: cause établie et négatifs stricts, ou écart exact documenté.
### Task 3: Vérification et livraison gouvernée
check_scope, ciblé/broad, Ruff/budget/protocole/OpenSpec/sécurité et revue indépendante du diff entier. Publier HEAD final ; CI protégée exacte ; merge commit sous GOV-MERGE-01 seulement si toutes les gates passent. Vérifier CI canonique, Sonar, archive et nettoyage borné après ancestralité.
Expected: reçus exacts ; aucune qualification runtime SCI ou release déduite.
