# CI-SIGNAL-QUALIFY-01 — enquête en cours

GO BUILD : 2 décembre 2026, acte opérateur « oui go » après revue PO. Source de départ e2ca74c749a1655a0ffba4250ba64cae91399f35.

## Rouge conservé
CI canonique 46724791156, job pytest shard 5 / 142919794563, Run pytest with coverage. Le cas `[sigxcpu]` attend -24 et reçoit -9. 1 FAIL / 1624 PASS. Le refus par le parent est acquis ; les assertions ultérieures de cleanup n'ont pas été atteintes. Même arbre que la PR verte, aucune modification du worker/superviseur/test par GOV-TRACE-01. Cause historique UNKNOWN.

## Étape initiale : observation seulement
Sondes bornées dans le seul test : import/job/sortie/signal enfant, limite CORE/disposition du signal, OS/Python effectifs et core_pattern Linux ; spawn et éventuel kill parent avec State/CoreDumping/VmRSS du seul enfant synthétique. Pas d'argv, environnement, secrets ou données personnelles. Assertions de signaux inchangées. Aucun RLIMIT_CORE appliqué à ce stade. Aucune modification produit.

Local : 5 cas instrumentés PASS ; broad worker/contrat/SQLite/API mobile : 83 PASS / 4 SKIP (Darwin, Python 3.14.7). Les sondes génèrent cinq avertissements diagnostiques attendus. La première commande broad utilisait par erreur le nom inexistant contracts.py : aucun test exécuté, commande corrigée vers contract.py, erreur conservée dans la preuve privée. Ruff, budget 260≤548, protocole et OpenSpec strict PASS. Pas de sweep intégral local (tier ISOLATED).

Ces témoins ne reproduisent pas Linux ni ne qualifient Python SCI 3.11.14. Une CI verte ne suffira pas à établir la cause. Merge et correctif restent HOLD en attendant les expériences Linux.

## Frontières
Produit, budgets, workflow et dépendances intacts. GOV-TRACE-01 reste HOLD sur son gate canonique. Aucun GO OPS/DATA/RELEASE, APK, OTA ou qualification opérationnelle.
