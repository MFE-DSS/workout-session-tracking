# FENETRE-READ-01 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax.

**Goal:** Borner la consultation 7/14/28j par l'observation propriétaire serveur courante, sans utiliser Date.now.

**Architecture:** GET/auth/me ajoute server_nowUTC au moment de sa réponse. MuscleObservedLoadClient.readPeriod renvoie {outcome,window}, où la fenêtre vient de cette observation ; la ressource conserve la fenêtre effective et le Host demande une période. read(window) reste inchangé.

**Tech Stack:** Python/FastAPI, TypeScript/Expo58, pytest/Jest, aucun ajout de dépendance.

**Spec:** openspec/changes/archive/2026-11-30-fenetre-read-01/design.md et BUILD_SCOPE.md.

## Global Constraints

Dix chemins code/tests autorisés après amendement de fixture explicite dans FILE_LEASES.json, documents propres au scope seulement. Aucun SCI, TIME-01, writer, SQLite, AuthSession, DTO scientifique, géométrie, couleur, texte artistique ou baseline modifié. Pas de nouvelle image/APK/OTA/déploiement. Préserver les preuves de422 et la cause historique exacte UNKNOWN. Délai de lecture propriétaire10s, égal au transport existant ; réponse tardive => unknown. Ne pas forcer auth/refresh, créer une autre horloge ou soustraire un délai arbitraire. Conserver owner/backend/sequence et les bornes explicites.

## Review Focus

- Ancien backend sans server_now : aucune invention de date ou faux zéro, lecture précédente identifiable.
- Changement de propriétaire pendant la réponse de l'identité ou de SCI : annuler sans fuite de lecture.
- Propriétaire lent/réponse reçue après deadline/suspension : aucune nouvelle lecture SCI tardive.
- Dates limites UTC (minuit, mois/année, fenêtre non représentable) : conserver les instants effectifs, pas ceux de l'appareil.
- Aucune nouvelle mutation auth ou métier ; scopes login/refresh et garde SCI restent inchangés.

### Task 1: Observation serveur propriétaire additive

**Files:** app/routers/mobile_api.py; tests/test_d9_mobile_auth.py; tests/test_mob03_account_api.py.
**Interfaces:** GET/auth/me conserve id/username, ajoute server_nowUTC Z. Login/refresh user inchangés.

- [x] Ajouter un test du GET no-store/UTC frais avec horloge serveur contrôlée et comparaison de toutes les tables avant/après le GET.
- [x] Exécuter le test, observer RED pour champ manquant, conserver le log.
- [x] Modifier seulement le retour GET/auth/me et l'assertion de compatibilité MOB03 sur l'identité.
- [x] Exécuter les tests auth et intégration. Expected: verts, aucune modification login/refresh ni writer.
- [x] Consigner dans le ledger ; commit groupé après les gates finaux.

### Task 2: Périodes de consultation et ressource

**Files:** clients/mobile/src/api/muscleObservedLoad.ts et .test.ts; muscleObservedLoadResource.ts et .test.ts; ui/muscleWork/MuscleWorkHost.tsx et .test.ts.
**Interfaces:** readPeriod(days:7|14|28) -> Promise<{outcome:MuscleObservedLoadOutcome;window:MuscleObservedLoadWindow|null}>. Client propriétaire {id,server_now}; ressource refreshPeriod(days). refresh(window) conservé. Host ne calcule plus Date.now.

- [x] Ajouter les tests RED du port de période avec Date.now en avance/recul, frontière UTC, ancien backend, date invalide, owner invalide, réponse tardive et identité remplacée.
- [x] Vérifier RED réel (readPeriod manquant), puis implémenter la méthode en conservant read(window), exceptions et decoder.
- [x] Tester RED refreshPeriod : requested effectif, précédent conservé, compte/séquence/late response, annulation/401 purge.
- [x] Implémenter refreshPeriod et basculer uniquement le hook de lecture du Host, sans rendu modifié.
- [x] Actualiser les doubles de port du test Host et vérifier sa demande de période indépendante de Date.now, focus/refocus et états conservés.
- [x] Exécuter ciblés puis tests natifs/API/ressources consommateurs prescrits et TypeScript. Expected: verts ; copie/styles/JSX inchangés.

### Task 3: Qualification, revue et livraison

**Files:** documents propres au scope et registry seulement ; code autorisé en corrections bornées.

- [x] check_scope et tier prescrit ; OpenSpec strict, budget/spec, Ruff/Bandit/Gitleaks applicables, broad ciblé auth et mobile ; pas de full sweep local inutile.
- [x] Rejouer le vrai ConnectedApp candidat dans le banc Android existant local distinct du QA signé avec backend synthétique candidat et horloges divergentes. Conserver les limites si un banc est indisponible ; aucune nouvelle image ou OTA pour les contourner.
- [x] Revue indépendante fraîche du diff complet et de ses risques ; corriger les Important en RED→GREEN.
- [x] Vérifier les empreintes des sources interdites, scope exact et parent frais ; aucun commit UI géométrique sans décision applicable.
- [x] Commit/push/PR, checks protégés du HEAD exact ; merge GOV-MERGE-01 sans nouveau GO routinier si tous les gates réussissent. Archive/closeout puis nettoyage borné vérifié.
- [x] Reçu final séparant code, preuve locale, image backend non reconstruite, QA toujours sur ancien backend et OTA non publiée.
