# CI-SIGNAL-QUALIFY-01 — clôture diagnostique, risque causal distinct

**Instantané après merge code ; clôture finale conditionnée aux CI exactes de publication et au nettoyage borné.** La préparation de cette archive ne déclare pas les contrôles canoniques encore en cours comme réussis. Le [reçu final public, consigné dans la PR480](https://github.com/MFE-DSS/workout-session-tracking/pull/480) porte les SHA/CI définitifs après observation ; `DELIVERY_RECEIPT.json` garde ce point de séquence sans anticipation.

## Livré et accepté
Acte initial GO BUILD et amendement opérateur distinct2décembre2026 sont conservés dans l'archive OpenSpec. L'amendement admet UNKNOWN uniquement pour livrer les sondes du candidat7d67d6c ; il ne corrige pas la cause et n'autorise ni SCI/runtime, ni OPS/DATA/RELEASE.

PR480, HEAD7a3195ad8938226e5339e241a882a5dd900508d5, merge commitd0855aaffbc8000d4406b89199b83e1a2a0e4f5a. Arbre testé et arbre mergé identiques, test SHA2567571b7620bd4431106e7473858c76f84d4acad3c72f0c18e1120ce81284d3a01 inchangé depuis l'acceptation. CI PR46907007456, attempt1,11jobs SUCCESS. CI canonique code46911391603 en cours au moment de cet instantané. Le merge de clôture reste interdit tant que ses gates et celles de sa propre PR ne sont pas toutes satisfaites selon GOV-MERGE-01.

## Preuves conservées
Rouge historique46724791156 : SIGKILL(-9) contre SIGXCPU(-24), cause UNKNOWN. Aucun re-run destiné à l'effacer. Trois campagnes pré-amendement et leurs13 injections -24 sont conservées ; la CI amendée ajoute six injections strictes -24, sans kill parent observé sur ces cas. Aucun nouveau résultat ne requalifie l'incident antérieur.

Sondes phase/signal/kill/wait, timeout réel3s distinct, refus, reap, pipes, slot et intégrité de la base réellement fournie sont gardés. Cinq Important de revue du dispositif ont été corrigés RED→GREEN en un passage ; local93PASS/4SKIP, Ruff/budget/protocole/OpenSpec strict et Gitleaks4commits passent. Les preuves Linux sont celles des HEADs réellement exécutés ; elles ne qualifient pas SCI/Python3.11.14 depuis CI/Python3.11.18.

Sonar : Quality Gate ERROR, deux S5778 OPEN/MAJOR/CODE_SMELL conservés, sans seuil changé ni auto-résolution, sous GOV-SONAR-01 consultatif. Revue documentaire indépendante favorable,0Critical/0Important,1Minor différé : titre historique « Verdict actuel » dans l'instantané d'enquête. La décision ultérieure et le présent reçu explicitent la chronologie.

## Risque qui reste ouvert
[RESIDUAL_CAUSAL_RISK.md](../../../openspec/changes/archive/2026-12-02-ci-signal-qualify-01/RESIDUAL_CAUSAL_RISK.md) reste OPEN_UNKNOWN après la clôture diagnostique. Aucun CORE=0 ni correctif causal appliqué. Un nouveau SIGKILL inattendu ou tout rouge obligatoire impose conservation et investigation, sans retry automatique, hausse de budget ou relaxation d'assertion.

## Invariants et suite produit
Worker/superviseur, délais/budgets, SCI/TIME-01, writers, stockage, données, workflow, application et pixels restent inchangés. Aucun APK/OTA, déploiement, nouvelle collecte ou attribution de testeur. Le travail unique et les preuves sont conservés avant tout retrait de nos seules branches/worktrees, avec ancestralité et arbre vérifiés ; les worktrees et changements utilisateur restent préservés.

Le gate final de GOV-TRACE-01 avait échoué sur ce témoin inchangé par son propre code ; seule une CI canonique effectivement réussie avec ces sondes admises peut lever ce blocage de livraison. La cause historique et le risque restent ouverts. La priorité produit demeure la qualification OPS et la recette physique, sous leurs autorisations propres ; aucun chantier de gouvernance supplémentaire n'est créé ici.
