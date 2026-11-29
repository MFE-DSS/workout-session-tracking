# DA-READINESS-01 — scope natif exact proposé,29novembre2026

**NATIVE_GO_BUILD_PENDING / G1_ARTISTIC_ACCEPTED_ONLY / PIXELS_PENDING.** Aucun fichier produit modifié. Canonique frais `4abe0c1c25536b0557e6933d70488f4f2935821c`, branche documentaire `spec/da-readiness-01-native`. Même change `da-readiness-01-instrument` ; worktree et G1 antérieurs préservés.

## Résultat attendu

Depuis MISSION/PushA, ouvrir un instrument : choisir une des11zones BodyMap, une fenêtre7/14/28jours, lire quantité documentaire et qualité distincte, explorer exercices/faits/sources, revenir au même état MISSION. Les3dimensions non dessinées restent accessibles. PushA7exercices/21séries reste une prescription, jamais des faits accomplis ou des identités E1…E7 universelles.

## Fichiers produit proposés

Chemins relatifs à `clients/mobile/`. Aucun des fichiers neufs n’est encore créé.

| Action | Fichier | Responsabilité |
|---|---|---|
| Créer | `src/api/muscleObservedLoad.contract.json` | Schéma structurel SCI attesté, aucune politique modifiée. |
| Créer | `src/api/muscleObservedLoadDTO.ts` | Types/décodage fermé et borné ; identités, fenêtres et valeurs manquantes. |
| Créer | `src/api/muscleObservedLoad.ts` | GET négocié, AuthSession et refus HTTP. |
| Créer | `src/api/muscleObservedLoadResource.ts` | Lecture mémoire, génération/ordre/ancienneté. |
| Créer | `src/ui/muscleWork/muscleWorkPresentation.ts` | Index/présentation des preuves reçues, sans SCI locale. |
| Créer | `src/ui/muscleWork/MuscleWorkHost.tsx` | Cycle, focus, fenêtre, sélection, profondeur, retour. |
| Créer | `src/ui/muscleWork/MuscleWorkInstrument.tsx` | Composite anatomie/lecture/mémoire. |
| Créer | `test/muscleObservedLoadFixtures.ts` | Témoins étiquetés, dérivés des fixtures admissibles. |
| Créer | `src/api/muscleObservedLoadDTO.test.ts` | Structure, identité, bornes et adversaires. |
| Créer | `src/api/muscleObservedLoad.test.ts` | Auth, en-tête, fenêtre, erreurs et GET seul. |
| Créer | `src/api/muscleObservedLoadResource.test.ts` | Courses A/B/backend/périodes et précédentes. |
| Créer | `src/ui/muscleWork/muscleWorkPresentation.test.ts` |15→11, non représentés, union, qualité/provenance. |
| Créer | `src/ui/muscleWork/MuscleWorkHost.test.ts` | Retour/focus/réseau/sélection. |
| Créer | `src/ui/muscleWork/MuscleWorkInstrument.test.ts` | Rendu, labels, reflow, disclosure. |
| Créer | `src/sync/muscleObservedLoadConnectedApp.test.ts` | Vrai câblage, MISSION/journal inchangés, zéro mutation. |
| Modifier | `ConnectedApp.tsx` | Port propriétaire, ouverture/fermeture, MISSION montée, nettoyage d’identité. |
| Modifier | `src/ui/mission/MissionActionHost.tsx` | Accès facultatif au lecteur dans les orientations MISSION. |
| Modifier | `src/ui/mission/MissionCockpitScreen.tsx` | Même accès historique ; Démarrer/Préparer intacts. |
| Modifier | `src/ui/mission/MissionActionHost.test.ts` | Garde accès read-only/actions existantes. |
| Modifier | `src/ui/mission/MissionCockpitScreen.test.ts` | Préparation/action/source conservées. |

Docs de ce change, sources/QA/rapport/closeout propres, registre et preuves natives associés inclus. Aucun autre fichier produit implicite ; nécessité nouvelle → amendement exact.

## Dépendances en lecture seule

AuthSession, api/http.ts, BodyMapView/viewPresets/bodyGeometry, FrameC/RecessedWindow/NumericReadout, contrôles AUREN/thème, Progress, journal et exécution. Shell D4, routes globales, géométries, baselines LOCKED et tous les modules serveur hors édition.

API : `GET /api/mobile/v1/me/muscle-observed-load?from=…&until=…&time_zone=UTC`, en-tête `X-Auren-Muscle-Observed-Load-Contract: muscle-observed-load/1.0.0`, bearer propriétaire. `/api/mobile/v1/auth/me` confirme l’identité avec le transport existant. Origine du runtime ConnectedApp ; aucun nouveau compte, secret ou endpoint.

## États requis

Chargement, AVAILABLE/OBSERVED, PARTIAL, UNKNOWN, EMPTY certifié,503,406,422,401, timeout et réseau. Une précédente reste liée à son identité/backend, read_id/window/as_of ; elle n’est jamais rendue comme actuelle sous une nouvelle fenêtre. Une réponse tardive n’écrase pas une autre identité ou période. Aucun échec ne produit zéro ou ne bloque MISSION.

## Vérification et livraison après GO

[TEST_PLAN](TEST_PLAN.md) et plan lié dans tasks. check_scope avant checks ; minimum shared_code par jugement pour ConnectedApp si le script sous-estime le TS. Tests ciblés/broad mobile-auth-MISSION-history-ownership, TypeScript et visuels ; pas de full sweep backend local redondant. CI obligatoire sur le vrai HEAD final.

ConnectedApp Android réel360/480dp, normal/grande fonte178,6%, taps/scroll, index, détails, sources, A/B, réseau et retour. Vraies réponses QA distinguées des contre-exemples contractuels. TalkBack réellement exécuté séparé de l’inspection de labels ; physique non certifié. Un storyboard unique, mêmes faits, comparé au G1.

**Décision pixels explicite avant tout commit UI.** G1 non redemandé ; pixels non présumés. Puis revue indépendante entière, PR unique, CI exacte, merge par commit sous GOV-MERGE-01 et closeout sans GO MERGE routinier.

## Exclusions

Backend, SCI/P07/DTO publics/politiques/budgets, nouveaux totaux, énergie/récupération/activation, allocation MISSION/V3, TIME-01, writers, migrations, SQLite, anatomie/assets/couleurs/rails nouveaux, dépendances et baselines LOCKED. Aucune configuration ou mutation QA, DATA réel, affectation de testeur, APK, OTA ou Store.

## Décision proposée — NON ENREGISTRÉE

> J’autorise le GO BUILD natif DA-READINESS-01 selon ce BUILD_SCOPE du29novembre2026, ses fichiers exacts et ses tests. Le G1 artistique acquis est conservé. J’autorise le consommateur read-only et sa preuve dans le banc Android existant distinct de l’APK QA. Les pixels ConnectedApp conservent leur décision avant commit UI. Aucun backend/SCI/TIME-01/SQLite, géométrie LOCKED, dépendance, DATA réel, infrastructure, APK ou OTA n’est autorisé.

Mandat joint : « Native GO BUILD and final pixel acceptance are NOT yet granted ». La formule ci-dessus ne constitue pas une décision reçue ; CLAUDE.md §6/§5.1 s’applique.
