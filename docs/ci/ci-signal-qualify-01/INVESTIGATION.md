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

## Campagne de six injections — mismatch non reproduit
Run 46846766752, HEAD 2c8b448827697528dd574b15717fa67d29d00c55 ; shard5 1630 PASS, 16 warnings, 716,01s. Les six cas SIGXCPU retournent strictement -24 ; aucun kill parent observé. Signal→fin de lecture : 0,087208 à 0,545195s. Le timeout distinct passe avec SIGKILL/refus/reap/pipes/slot. Même image runner ubuntu-26.04 20261122.9.1, Python3.11.18. Ces observations ne démontrent pas la cause du rouge historique.

## Revue indépendante et un passage de correction des sondes
Revue fraîche read-only du diff entier e2ca74c..2c8b448 : Critical0, Important5, Minor0. Les cinq constats concernent le dispositif de test, pas le produit ni la cause initiale : poll pouvant récolter l'enfant ; panne facultative de trace interrompant le stub ; warning masquant l'exception initiale sous -W error ; URL distincte de la base vérifiée ; core_pattern brut pouvant divulguer des arguments.

Corrections test-only : vérifier returncode déjà renseigné sans poll/wait ; journaliser les appels/retours/TimeoutExpired de wait sans changer les exceptions ; rendre les accès facultatifs ; limiter le traitement informatif à la seule catégorie SignalProbeWarning (les autres warnings et assertions gardent leur politique) ; transmettre l'URL de la base réellement vérifiée ; classifier le collecteur sans chemin/arguments bruts.

RED :16 échecs ciblés reproduisant les cinq gaps, puis témoins du wait absent ; GREEN ciblé16 PASS, broad93 PASS/4 SKIP, 10 warnings diagnostiques, 12,34s. Une commodité modèle inexistante dans les trois nouveaux tests a été corrigée vers l'API existante, et une substitution trop large dans un test non concerné a été rétablie ; ces échecs restent archivés, pas reclassés en défaut produit. Aucun autre test ancien hors fixture/cleanup autorisés n'est modifié.

Aucun CORE=0, signal accepté supplémentaire, retry, skip d'un ancien cas, budget changé ou modification produit. Le nouveau témoin WNOWAIT n'est exécuté que si os.waitid existe (disponible sur le poste testé et Linux) ; aucune ancienne assertion n'est conditionnée. Les essais négatifs de sonde réutilisent un DTO canonique synthétique complet du vrai worker et vérifient son émission avant le défaut de flush.

## Verdict actuel
Cause historique UNKNOWN ; aucun correctif causal admis. PR #480 demeure draft/HOLD, malgré les nouvelles campagnes vertes. GOV-TRACE-01 n'est pas CLOSED+CLEANED. Le HEAD final des sondes doit encore passer la CI protégée ; aucune CI canonique de ce delta ni qualification SCI3.11.14 n'est prétendue. Selon BUILD_SCOPE.md, une cause indéterminée interdit la fusion ; une dérogation ne pourrait venir que d'un amendement opérateur explicite, jamais d'un vert de convenance.


## Décision opérateur ultérieure — admission diagnostique limitée
Le2décembre2026, après lecture du CR, l’opérateur accorde AMENDMENT APPROVED FOR DIAGNOSTIC DELIVERY. Acte versionné distinct : `openspec/changes/ci-signal-qualify-01/OPERATOR_AMENDMENT.json`. Le HOLD historique du compte rendu reste un fait antérieur ; le nouveau jugement lève exclusivement l’exigence de cause démontrée pour livrer les sondes exactes du7d67d6c. Aucun fait antérieur ni code du candidat n’est réécrit.

Dernière campagne7d67d6c /46849997838 :11jobs SUCCESS,9457backend PASS/3SKIP,1695mobile+TypeScript,77visuels. Sonar Quality Gate ERROR : deux CODE_SMELL MAJOR S5778 ouverts, conservés selon GOV-SONAR-01. Cause UNKNOWN et risque OPEN_UNKNOWN restent indépendants de la future clôture de livraison. Toute nouvelle occurrence rouge exige investigation, jamais retry automatique.

Le vrai HEAD documentaire amendé doit encore obtenir ses gates exactes ; aucun merge n'est acquis par cette seule entrée. Le code de test doit rester empreinte7571b7620bd4431106e7473858c76f84d4acad3c72f0c18e1120ce81284d3a01, worker/superviseur et budgets inchangés.
