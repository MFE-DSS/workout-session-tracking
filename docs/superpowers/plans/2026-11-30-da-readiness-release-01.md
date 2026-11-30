# DA-READINESS-RELEASE-01 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** livrer les deux adaptateurs d'attestation du profil OVH SCI existant, sans opération distante ni release.
**Architecture:** profilv2 intact ; politiquev3 fermée avec schema_version, gid, source_sha, image_id, memory_swap_bytes, runtime_profile. Observationv3 remplace health par docker_health:null, files et ambient_sci_variables:0 ; santé HTTPS indépendante obligatoire. Collecteur autonome, borné et sans secrets ; deux observations host entourent les lectures HTTPS.
**Tech Stack:** Python stdlib, httpx, pytest, Linux openat/FD ; aucune dépendance nouvelle.
**Spec:** openspec/changes/da-readiness-release-01/BUILD_AMENDMENT.md et acte GO30novembre2026 dans AUTHORIZATION.md.

## Global Constraints

Cinq chemins exacts ;source5f6ae2cc/image30ce094f/config179df835/profil73938238 épinglés. V2 inchangé. Requêtes4096octets,sortie65536octets,SSH15s ;1CPU/2Gio,swap2Gio,pids128,tmpfs64Mio ; aucun changementSCI/client/stockage/TIME01. Aucun OVH/apply/dispatch/APK/OTA/DATA. CI protégée et merge commit sous GOV-MERGE-01.

## Review Focus

- Confusion de profils ou perte de permission/identité : Task1 négatifs fermés et v2.
- DockerHealth absent promu en healthy ou HTTP200 insuffisant : Task1 double santé/TLS.
- Lecture d'un fichier remplacé, liens/ACL/permissions ou secret en sortie : Task2 FD/limites/captures.
- Digest/profil/flag/source/image/candidat divergents : Tasks1/2.
- Réseau, routage nginx ou writer concurrents : Tasks1/2 régressions et Task3 broad.

### Task 1: Client et schéma v3 fermé

**Files:** tools/qa_delivery/ovh_observation.py ; tests/test_qa_delivery_ovh_observation.py.
**Interfaces:** consumes politique/recordv2 existants ; produces validation duale et observe_ovh sélectionnant request3 par politique3, sans changer v2.
- [ ] Écrire fixturev3 sourcée et tests policy/record/HTTPS ; runpytest ciblé, préserver RED de l'admission manquante.
- [ ] Implémenter branches v3 fermées et pins exacts ; deux lectures HTTPSv3 et nonce/identité/peer/source conservés.
- [ ] Négatifs : mélange v2/v3, unknowns, montages/RW/UID/GID/budgets/profil/fichiers, Dockerhealthstarting/unhealthy, santéHTTP1/2,TLS, identité/routage/fraîcheur.
- [ ] Run module entier ; attendu GREEN avec v2 intact.

### Task 2: Collecteur autonome et confiance des fichiers

**Files:** deploy/qa/observe_ovh.py ; tests/test_qa_delivery_ovh_observation.py ; tests/test_qa_delivery_shared_host.py.
**Interfaces:** consumes schémav3 Task1 ; produces recordv3 issu des commandes fixes et fichiers FD.
- [ ] RED du runtime capturé, du record/sortie et des négatifs filesystem.
- [ ] Collecter Healthnullable sans logs, UID/GID exacts,3montages et Source exactes, MemorySwap ; ne projeter de DockerEnv que le préfixe SCI, qui doit être vide : les trois variables backend proviennent du lanceur immuable et du descripteur privé attesté, pas de l'environnement ambiant.
- [ ] Lire fichiers config/profil depuis les seules racines de volume admises ; openat/nofollow/nonblock, taille64K, permissions/liens/ACL, digests, réouverture et revalidation des bindings FD ; aucun contenu exposé.
- [ ] Tester empreintes/permissions/parents/liens/ACL/races/tailles, aucun Env brut, routage/activation/writer et nettoyage FD ; v2 toujours GREEN.

### Task 3: Métadonnées et livraison

**Files:** docs/release/rel-03/candidate.json et documents du change/rapport/closeout.
**Interfaces:** consumes profilv3 validé ; actualise seulement3identités de cible dans candidate.
- [ ] Actualiser target.source_sha/deployment_reference/configuration_sha256 aux observations ; préserver backup/continuité historiques, défautBUILD_APK et identité native.
- [ ] check_scope ; releverCI_INFRA pour adaptateurs de release, sweep local borné via run_local_sweep.sh seulement, broadrelease/sécurité/OpenSpec.
- [ ] Une revue indépendante du diff entier ; corriger Important in-scope avec RED→GREEN ; refus hors scope =HOLD.
- [ ] Commit/push/PR uniques du scope après revue, CI protégée exactHEAD, mergecommit et CIcanonique ; archive/closeout docs viaPR et nettoyage propres. Préserver preuves privées.
- [ ] Fournir delta opérationnel exact futur pour collecteur/policy/activation/routing, sans appliquer ; gates bundle/release/physique distinctes.

## Self-review

Task1/2 partagent le schéma fermé ; Task2 doit retourner files/ambient_sci_variables sans champ health sousv3. Task3 ne change pas les bytes natifs/SCI et ne remplace pas une preuve fraîche par l'observation29novembre. Les sources sensibles du config sont seulement hashées et son descripteur canonique vérifié, jamais exposées. Commit commun après revue pour maintenir cohérence des deux côtés du protocole.

## Amendement de scope enregistré30novembre2026

L’acte DA_READINESS_RELEASE_01_PIPELINE_ASSERTION_20261130 ajoute le seul chemin tests/test_qa_delivery_pipeline.py pour son unique assertion de cible, sans modifier les cinq chemins produit/contrat autorisés ni aucune autre garde. La livraison reste commune aux adaptateurs cohérents ; aucune nouvelle revue de domaine ou permission de release ne résulte de cet acte.

## Ruling de vérification30novembre2026 — politique anti-overcheck

Relecture de .check-policy.json : CI_INFRA vise .github/**, scripts/**, requirements/pyproject/package.json. Aucun de ces chemins ni pipeline n'est modifié. Le relèvement initial était trop large : le tier ISOLATED imprimé par check_scope est relevé SHARED_CODE pour la consommation dynamique REL03, pas CI_INFRA. Appliquer le broad release complet et la CI protégée globale ; interrompre le full local lent conformément à CLAUDE §1, sans le compter PASS. Aucun check/threshold/policy modifié, aucune CI réduite.
