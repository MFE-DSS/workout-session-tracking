# DA-READINESS-01 Native Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task only after explicit native GO BUILD. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** explorer le travail musculaire documenté depuis MISSION sans créer d’autorité scientifique ou temporelle.

**Architecture:** GET propriétaire négocié, décodeur fermé, ressource mémoire liée à identité/backend ; hôte exploratoire unique autour du BodyMap canonique. ConnectedApp garde le parcours et MISSION reste montée.

**Tech Stack:** Expo58.0.17, RN0.88.0, TypeScript6.0.3, Jest30.5.2, composants AUREN existants ; aucune dépendance ou binaire nouveau.

**Spec:** `openspec/changes/da-readiness-01-instrument/{BUILD_SCOPE,design,SOURCE_MAPPING,TEST_PLAN}.md` et `specs/muscle-resource-instrument/spec.md`.

## Global Constraints

- NATIVE_GO_BUILD_PENDING et PIXELS_PENDING : ce plan n’autorise pas apply.
- Base4abe0c1c à rafraîchir, leases partagées à acquérir après GO ;20fichiers produit exacts dans BUILD_SCOPE.
- Schéma public1.0.0/P07/SCI/temps/SQLite/writers/budgets/primitives inchangés.
- Données QA synthétiques existantes uniquement ; aucun nouvel APK, OTA, compte ou changement infra.
- Corps de réponse limité au plafond de sortie existant1,048,576octets UTF-8 avant JSON ; limites de forme dérivées du contrat et du producteur, sans relever ses budgets.
- Fenêtre UTC demi-ouverte figée par requête ; propositions7/14/28jours, défaut14 ; pas de date d’effort inventée.
- Aucun commit UI avant pixels ; cette règle diffère du séquencement de commits générique des skills. Une seule PR de change après les gates.

## Review Focus

- CompteA tardif aprèsB et même owner_id sur un autre backend : aucun ancien résultat affiché (tâche2).
- Date capture/événement/dernière qualifiée confondues : axes distincts, aucun max local (tâches1/3).
- PARTIAL avec quantité EXACT ou UNKNOWN avec faits : ne pas inventer une borne ou un zéro (tâche3).
- Retour après Préparer/blur/refresh : mêmes contrôleurs/UUID et état MISSION monté (tâche4).
- Reflow178,6%, fin de scroll et TalkBack réel : ne pas certifier depuis les seuls tests de labels (tâche5).

### Task 1: DTO fermé et GET propriétaire

**Files:** quatre fichiers API neufs et deux tests DTO/client du BUILD_SCOPE ; fixture associée dans test/muscleObservedLoadFixtures.ts.

**Interfaces:** `MuscleObservedLoadWindow={from:string;until:string;time_zone:'UTC'}` ; `decodeMuscleObservedLoad(raw:unknown,ownerId:number,window:MuscleObservedLoadWindow):MuscleObservedLoadRead|null` ; `createMuscleObservedLoadTransport(baseUrl:string,fetchImpl?:typeof fetch): (window:MuscleObservedLoadWindow,token:string)=>Promise<unknown>` ; `MuscleObservedLoadClient(auth:AuthSession,call:Transport,reader).read(window)` retourne confirmed/value, unknown, cancelled, unavailable ou rejected/status/code. Les types wire sont dérivés de _SCHEMA, pas d’un nouveau contrat.

- [ ] Écrire les tests `rejectsOtherOwnerAndWindow`, `rejectsUnknownFieldsAndUnsafeIds`, `requiresExactP07ShapeAndUniqueKeys`, `preservesNullAndTypedContext`, `negotiatesGetOnlyAndBoundsBody`, `timesOutDuringBodyRead`, `reports401406422503` ; aucun POST métier.
- [ ] Exécuter Jest sur src/api/muscleObservedLoadDTO.test.ts et src/api/muscleObservedLoad.test.ts ; constater RED des interfaces absentes ou assertions visées, pas un RED de harnais invalide.
- [ ] Extraire/copier le schéma littéral attesté depuis contracts.py, vérifier son hash et implémenter décodage/transport read-only minimal. Aucun changement de décodeurV3 commun.
- [ ] Même commande : GREEN, propriétaire/fenêtre et limites vérifiés. Le digest reçu reste une référence de provenance ; ne pas lui attribuer une nouvelle autorité scientifique mobile.

### Task 2: Ressource liée à l’identité et au backend

**Files:** muscleObservedLoadResource.ts et son test.

**Interfaces:** `new MuscleObservedLoadResource(auth,client,backendScope)` ; `state`, `refresh(window)`, `invalidate()` ; état immutable par copie avec demande/capture/précédente distinctes et séquence. Pas de persistance.

- [ ] Tests `dropsLateOwnerAAfterB`, `clearsSameIdAcrossBackends`, `dropsOldWindowAfterNewSelection`, `marksPreviousWithOriginalWindowAndAsOf`, `purgesOnLogoutAndClose`, `doesNotPollOrWrite` ; RED réel.
- [ ] Implémenter révision+séquence+origine ; l’invalidation est synchrone avant lecture de state.
- [ ] Jest ciblé GREEN puis broad authSession/missionActionResource/trainingHistoryResource/weightHistoryResource.

### Task 3: Présentation et instrument unique

**Files:** deux modules nouveaux présentation/instrument et leurs tests correspondants ; Host sera lié à tâche4.

**Interfaces:** `MuscleWorkSelection={kind:'BODYMAP';zone:ZoneCode}|{kind:'SCI';zone:'anterior_delts'|'adductors'|'hip_flexors'}` ; `presentMuscleWork(read,selection:MuscleWorkSelection)` fournit des références aux quantités/preuves du DTO ; `MuscleWorkInstrument` reçoit cet état et des callbacks de période/zone/exercice/fait/sources/retour/refresh. Aucun callback métier d’exécution.

- [ ] Tests `keepsAll15DimensionsAnd11Presets`, `keepsPosteriorUnionWithoutScalarCredit`, `keepsUnknownInsteadOfCountingCards`, `separatesExactQuantityAndUnqualifiedTime`, `doesNotSynthesizeLastDate`, `keepsMachineAndPerImplement`, `excludesOutsideWindowFromCertainContributors` ; RED.
- [ ] Construire une fenêtre BodyMap pilotée par index, relevé40/type.figure, mémoire exploratoire et sources. Components restent read-only ; aucun nouveau path, couleur ou CalibrationRail.
- [ ] Tests GREEN et comparaison des huit empreintes LOCKED du G1 ; ne pas modifier les références pour faire passer.

### Task 4: Hôte, MISSION et continuité ConnectedApp

**Files:** MuscleWorkHost.tsx/test, ConnectedApp.tsx, deux consommateurs MISSION et leurs tests, sync/muscleObservedLoadConnectedApp.test.ts.

**Interfaces:** port facultatif `onMuscleWork:()=>void` dans les deux rendus MISSION ; hôte reçoit auth/client/backendScope/onClose. La vue MISSION reste montée et inaccessible aux interactions/AT pendant l’exploration. L’hôte ne possède que sa profondeur de consultation.

- [ ] Tests `opensWithoutStarting`, `returnsToSamePreparedMission`, `keepsJournalAndCommandIds`, `worksWhenReaderUnavailable`, `closesAtIdentityChange`, `restoresFocusAfterDisclosure` ; RED sur vrai câblage, pas seulement props fictives.
- [ ] Ajouter le seul port d’ouverture et la ressource locale ; gérer back/focus de l’hôte sans éditer les contrôleurs, TIME-01, les routes globales ou Progress.
- [ ] GREEN ciblé puis broad MISSION, auth, history, Library/BODY/NUT ConnectedApp et retours.

### Task 5: Preuve native et jugement pixels

**Files:** uniquement preuves/rapport du change, sans nouveau module produit hors scope.

- [ ] Identifier le banc Android existant et confirmer sourceJS/runtime/package/backend ; s’il manque, HOLD et besoin précis, pas d’APK implicite.
- [ ] Exécuter le TEST_PLAN sur ConnectedApp360/480dp, normal/178,6%, QA réel A/B, réseau, vraie sélection/scroll, détails et retour. Fixtures de contrat distinctement étiquetées.
- [ ] Capturer le storyboard unique ≤6planches et sources ; TalkBack exécuté ou UNAVAILABLE explicite. Appareil physique distinct.
- [ ] Soumettre les vrais pixels et attendre l’acte opérateur. Aucun commit UI avant lui.

### Task 6: Vérification finale, revue et livraison

- [ ] Re-fetch, check_scope et tier applicable, contrôles prescrits, TypeScript, visuel et broad mobile approprié ; pas de full sweep backend local injustifié.
- [ ] Une revue indépendante de l’intégralité du diff ; corriger les Important/Critical in-scope avec RED→GREEN. Tout besoin hors des20chemins appelle amendement.
- [ ] Après pixels et checks, commit/push/PR unique avec trailer requis, CI protégée du HEAD exact ; Sonar réel consigné sans bypass.
- [ ] GOV-MERGE-01 par commit de merge si gates satisfaites, CI canonique, archive/closeout et nettoyage de ce seul scope. Aucun déploiement/OTA.

## Self-review of plan

Coverage : phases1–7 du mandat reliées aux tâches1–6 ; états/API/SCIs →1–3, continuité →4, Android/accessibilité/pixels →5, gouvernance →6. Interfaces cohérentes ; aucun nom de wire field créé pour remplacer le DTO. Pas de code produit écrit dans cette préparation. Les détails de rendu restent contraints par G1 et le futur jugement natif, pas par une nouvelle galerie conceptuelle.
