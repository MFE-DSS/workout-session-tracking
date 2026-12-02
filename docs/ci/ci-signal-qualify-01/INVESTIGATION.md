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

## Première CI Linux instrumentée — observation sans reproduction
Run 46843379605, HEAD 55d402faeff7223128c6c04b6ab142254cf42456. Shard5 : 1625 PASS, 11 warnings, 1057,86s. Python 3.11.18 ; image runner ubuntu-26.04, version 20261122.9.1. Le stub hérite CORE=(-1,-1), SIGXCPU=SIG_DFL, et `core_pattern` transmet à systemd-coredump. Il atteint l'injection ; returncode=-24, aucun appel kill parent observé. Les autres contrôles requis sont verts ; Sonar suit séparément.

Ce constat postérieur ne démontre ni les ressources ni le mécanisme de terminaison du runner historique. Cause : UNKNOWN. La piste core/timeout demeure une hypothèse, aucun CORE=0 n'est ajouté.

## Campagne bornée suivante
Six injections SIGXCPU indépendantes et strictes (cas initial + cinq répliques), chacune avec sa fixture synthétique. Chaque échec fait échouer la campagne ; aucune relance silencieuse ou tolérance de signal. Horodatage monotone de fin de lecture ajouté ; sonde incomplète qualifiée indisponible plutôt que masquant le résultat de terminaison. Le timeout distinct appelle réellement read_owned sous le wall3s existant, vérifie SIGKILL/refus/reap/fermeture stdin-stdout/slot et intégrité de la base par le teardown existant. Les checks cleanup sont exécutés avant l'assertion stricte de signal, pour ne pas perdre leur preuve en cas de mismatch. Local revérifié : 88 PASS / 4 SKIP, 10 warnings diagnostiques, 13,01s, avec le garde de lecture de sonde tronquée. Ruff, budget, protocole et OpenSpec strict PASS.

Pas de correctif de convenance ni merge si la cause reste indéterminée après cette campagne.
