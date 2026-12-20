# Premier usage connecté L1 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:executing-plans, task-by-task. Une seule livraison; pas de commits UI avant les gates de rendu et de jugement PO existantes.

**Goal:** raccorder un premier usage compréhensible à ses autorités existantes et vérifier l’identité du même fait jusqu’au Journal.

**Architecture:** ConnectedApp orchestre les ports possédés existants. Les cinq surfaces locales consomment les DTO actuels; aucun controller/store/API nouveau. Le banc couvre la composition, les tests de services canoniques couvrent l’autorité et la recette physique reste distincte.

**Tech Stack:** React 19.3.0, React Native 0.88.0, Expo 58.0.17, TypeScript 6.0.3, Jest 30.5.2, Playwright 1.63.0; dépendances et lock inchangés.

**Spec:** openspec/changes/product-integration-first-use/specs/mobile/connected-first-use/spec.md, miroir préparatoire; contenu normatif proposé : 02_SCOPE_ET_PLAN.md du dossier.

## Global Constraints

- Base fraîche `81450c0007b2fa3d8e3b75e31e726785f71953cd`, scope `6f7d24b52e714fde7780eac807568c3231c2507236ab8cd6aa91681e14908d9b` et pins vérifiés avant écriture.
- Cinq fichiers produit, cinq tests, cinq banc/garde; seize références conditionnelles et manifeste seulement après admission.
- Aucun changement SCI, TIME-01, UUID, contrôleur, payload, API, stockage, permissions ou historique.
+- Commandes npm depuis clients/mobile; Python/pytest/OpenSpec depuis la racine du worktree, avec l’environnement canonique existant vérifié, sans installation opportuniste.
- Aucun import de CP4/G1-A/V2 non mergés; sources et preuves conservées.
- Les huit états visuels sont normaux Linux, pas une preuve native grande fonte.
- Pas de retry de commande automatique, pas de fallback laboratoire, pas de source scientifique de secours.
- Les GO publication/installation/DATA et le jugement PO visuel gardent leurs autorités propres.

## Review Focus

1. Retour d’une lecture du compte A après bascule vers B → T04, aucun résultat ni action étrangère.
2. Compte V3 COMPLETE lors du premier usage humain → T02, pas de reset/départ implicite.
3. Écriture inconnue puis retour Profil → T07/T11, réconciliation sans nouvelle intention.
4. Préférence V1 enregistrée et ancienne évaluation V3 → T06, aucune permission promue.
5. Focus, unité et valeur à grande fonte avec clavier → T15, aucune saisie perdue ni preuve physique déduite du web.

## I0 — Base, leases, delta et croquis

Files: tous les chemins et responsabilités sont listés dans 02_SCOPE_ET_PLAN.md. Aucun code produit avant ces préconditions.

- [x] Refaire remote HEAD / git status; vérifier tous les pins présents et les absences proposées; consigner les changements concurrents.
- [x] Relever disque/mémoire/processus du banc; ne pas relancer un Android non BENCH_READY ou sous son seuil. Aucun nettoyage automatique.
- [x] Lire les registres autoritaires; acquérir les leases L1; transfert du seul ContractFixture.tsx si l’acte inclut cette décision et que les deux autorités sont prouvées. Préserver les octets V2 et la preuve du transfert ancien de visual.spec.ts.
- [x] Créer le worktree isolé; copier le delta proposé et les documents nominatifs, pas la spec canonique prématurément.
- [x] Faire admettre le croquis 04 avec le GO BUILD proposé conformément à CLAUDE §5.6; les futurs pixels restent à juger séparément.
- [x] Exécuter `python scripts/check_scope.py` avant les vérifications locales du sprint; suivre son tier, sans full sweep systématique.

## I1 — Point d’entrée et profil connecté

Files: ConnectedApp.tsx, MissionActionHost.tsx, AccountPages.tsx et leurs trois tests de l’allowlist.

Interfaces: `TrainingPreparationOverview` et ses props exactes dans 02_SCOPE_ET_PLAN.md; `AccountSettingsScreen` ajoute seulement `onPreparation?:()=>void`. Ports existants : FirstUseV3Controller.load et MissionAction primary_action; aucune nouvelle méthode serveur.

- [x] RED `mission_first_use_has_explicit_primary_action`: action Préparer mon entraînement visible, un seul callback, tap du titre ne simule pas START; ajouter `mission_muscle_memory_is_navigation_not_start` (T01/T14).
- [x] RED `profile_preserves_unknown_and_provenance`: déclarations nulles/UNKNOWN/CONFLICT non remplacées; readback explicite, aucune valeur lab; `profile_complete_account_is_not_reset` (T02/T03).
- [x] RED `profile_late_owner_result_is_discarded`: deferred read A → auth B → resolve A; aucun détail de A, zéro START/PUT; `profile_mount_has_no_write` (T04).
- [x] Run depuis clients/mobile : `npm test -- --runInBand src/ui/mission/MissionActionHost.test.ts src/ui/account/trainingProfileOverview.test.ts src/sync/connectedApp.test.ts`. Expected RED fonctionnel conservé; pas une erreur de syntaxe.
- [x] Implémenter les signatures proposées dans les cinq fichiers uniquement; vue pure sans lecture/écriture au render; root capture ses tickets avant await et dispose la vue sur changement d’identité.
- [x] Rejouer la même commande; GREEN puis revue de la parité des callbacks. Pas de commit UI intermédiaire.

## I2 — Préparation, déclarations, proposition et refus

Files: PlanV3FirstUseScreen.tsx, TrainingPreferencesScreen.tsx et leurs deux tests.

Interfaces: mêmes props et méthodes existantes. Aucun champ de contrat ajouté. Données nécessaires : population_scope, limitations, objective, sessions_per_week, session_budgets_minutes; observation_progress et capacités pour les rencontres. Les autres noms déclarables ne sont pas présentés comme une personnalisation scientifique déjà démontrée.

- [x] RED `first_use_reads_owned_declarations_before_proposal`: rendre minimum connu et manques; aucune mutation au montage; capture source_revision conservée (T05).
- [x] RED `saved_v1_preference_does_not_admit_v3`: sauvegarde confirmée V1, ancienne recommandation toujours insuffisante ou à relire; callbacks non combinés (T06).
- [x] RED `first_use_missing_binding_is_insufficient`, `first_use_missing_bundle_is_refused`, `first_use_time_ack_is_explicit`: cas canoniques positif et négatif séparés (T08/T09/T10).
- [x] Run `npm test -- --runInBand src/ui/plan/planV3FirstUse.test.ts src/ui/account/trainingPreferencesScreen.test.ts`; préserver le rouge réel.
- [x] Recomposer l’entrée et les formulaires locaux avec Carnet; garder les branches UNKNOWN/refus, actions et handlers de calibrage; reprendre le brouillon, pas une nouvelle rencontre implicite.
- [x] Rejouer la même suite jusqu’au GREEN, sans modifier les assertions historiques. Vérifier V1 plage 1–7 distincte de la contrainte SCI V3 à 2.

## I3 — Une même identité jusqu’au Journal

Files: connectedApp.test.ts seulement pour les nouveaux scénarios; corriger dans les cinq fichiers produit autorisés si la cause y est prouvée. Les consumers d’exécution/Journal restent en lecture seule.

Interfaces: FirstSessionV3Client/receipt, SET, ExecutionV3 et journal existants. Aucun nouveau format de fixture prétendant être un DTO d’autorité.

- [x] RED `unknown_start_profile_return_does_not_submit_again`: même request_id, zéro nouveau START, lecture de la même intention (T07/T11).
- [x] RED `first_use_to_same_fact_journal`: fixture service canonique, mémoire propriétaire stable; une commande de départ explicite si requise, un seul SET, ACK non relu distinct de readback; mêmes session_id/se_id/set_id/op_id/révision et valeurs au Journal (T12/T13).
- [x] Run `npm test -- --runInBand src/sync/connectedApp.test.ts`; si le flux existant est déjà GREEN, conserver comme preuve de parité sans fabriquer un rouge.
- [x] Corriger uniquement un raccordement racine in-scope; si un controller ou le Journal doit changer, HOLD de ce delta avec cause et scope exact.
- [x] Vérifier services en série : `pytest -q tests/test_blueprint_runtime_sources.py tests/test_blueprint_runtime_http.py tests/test_plan_cal_01_owned.py tests/test_first_plan_v3_runtime_http.py tests/test_muscle_observed_load_writer_readback.py`. Environnement canonique synthétique isolé; jamais base QA/réelle. Les tests de services ne prouvent pas le tap iPhone.

## I4 — Banc réel et qualification native

Files: cinq banc/garde + seize références conditionnelles/manifeste; aucun workflow ni nouvelle dépendance.

Interfaces: `FirstUseJourneyFixture(p:{id:string}):React.ReactElement` dans le nouveau fichier de banc; seize IDs fermés, racine `first-use-fixture`, unknown `first-use-unknown`. Rendre les vrais MissionActionHost, TrainingPreparationOverview, TrainingPreferencesForm et PlanV3FirstUseScreen; doublures seulement aux ports de fixture. Pas de faux consumer stylé à la place.

- [x] RED garde `test_first_use_rejects_missing_or_duplicate_identity`, `test_first_use_requires_explicit_approval`, `test_first_use_preserves_prior_families`, `test_first_use_never_admits_linux200` (T16).
- [x] RED Playwright scénario non préparé : profil de champs attendus absent, racine fausse ou baseline non admise → refus; aucune promotion de fixture par l’URL. Les fixtures positives viennent des DTO de services canoniques; les transitions visuelles n’accordent pas les permissions.
- [x] Run `pytest -q tests/test_visual_contract_governance.py`; implémenter le raccordement fermé et négatifs sans élargir LOCKED_IDS ou CARNET_IDS pour absorber une autre famille.
- [x] Produire les rendus candidats sans modifier les références historiques. Native : confirmer source/Metro/app réellement exécutés, puis clavier/focus/font/safe areas sur les appareils autorisés disponibles; iPhone physique inconnu reste UNKNOWN (T15/T18).
- [x] Un seul board avant/après et une décision PO; aucun commit UI tant que le jugement applicable manque. Les captures web ne sont pas une preuve de binaire installé.
- [x] Seulement après acceptation : générer seulement la famille nominative dans le renderer épinglé. Utiliser l’export et l’environnement du run.sh existant, puis, dans ce conteneur au dossier /work/clients/mobile : `npx playwright test -c visual-contract/playwright.config.ts --grep '^CONNECTED-FIRST-USE-L1:' --update-snapshots=all`. Les seize nouveaux tests doivent porter ce préfixe exact; vérifier la liste collectée avant exécution. Ne pas lancer le mode approve global, qui réécrit toutes les familles. Aucun script/workflow modifié. Rejouer ensuite `bash clients/mobile/visual-contract/run.sh test`; attendu historique intact, seize nouveaux comparés, unknown et négatifs passants.

## I5 — Broad, revue et livraison

- [x] Refaire check_scope sur le diff exact; tests ciblés puis broad ciblé parité Legacy/V3/ownership, TypeScript `npm run typecheck`; aucun full local systématique.
- [x] Broad mobile en série : `npm test -- --runInBand src/sync/connectedApp.test.ts src/sync/muscleObservedLoadConnectedApp.test.ts src/api/firstUseV3.test.ts src/api/blueprintV3.test.ts src/api/missionActionResource.test.ts src/ui/mission/MissionActionHost.test.ts src/ui/account/trainingPreferencesScreen.test.ts src/ui/account/useTrainingPreferencesEditor.test.ts src/ui/account/trainingProfileOverview.test.ts src/ui/plan/planV3FirstUse.test.ts`.
- [x] `python scripts/check_spec_protocol.py`; `openspec validate product-integration-first-use --strict`; Ruff sur nouveau Python s’il y en a (aucun prévu), budget, Bandit/Gitleaks selon les commandes canoniques du tier. Aucun install automatique de dépendance.
- [x] Comparer pins protégés, API/payloads, UUID/temps, permissions et callbacks; établir provenance des preuves et statut des anciens incidents. Revue indépendante finale du diff entier et des critères six axes.
- [x] Si toutes les gates de commit applicables sont satisfaites, commit/push/PR dans le périmètre, CI protégée du véritable HEAD; rouge obligatoire → arrêt et diagnostic borné, pas retry automatique métier.
- [x] GOV-MERGE-01 appliqué à la PR de code486 sur base fraîche et HEAD exact, validations humaines scoped, merge commit sans bypass. Les contrôles canoniques, l’intégration du closeout et le nettoyage restent des obligations de livraison à constater séparément; cette coche ne les certifie pas (voir CLOSEOUT.md).
- [x] Réserver PRODUCT_ACCEPTED à la recette physique sans assistance sur paquet exact (T17/T18). Si elle n’est pas exécutée : PHYSICAL_PENDING, aucun récit de succès global. Préparer l’acte d’installation/publication réellement nécessaire, pas l’exécuter implicitement.

## Autorevue du plan

Couverture A–E : matrice20 dans le dossier, cinq livraisons, composition 04, six critères et tâches I0–I5. Types : DeclarationsV3 / FactV3 / callbacks existants; aucune méthode de controller ajoutée. Risques cinq classes reliés à T02/T04/T06/T07/T11/T15. Proportion : un plan pour une tranche verticale, pas un plan par module. Aucun commit ni build exécuté par la préparation.


## Précisions PO du GO BUILD L1 (19 décembre 2026)

Le wireframe 04 est fonctionnel uniquement. La composition et les pixels natifs restent à juger; aucun choix artistique historique n’est automatiquement reconduit. Réutiliser un composant existant est une décision d’implémentation dans l’allowlist, pas une acceptation esthétique. Les cinq surfaces locales restent les seules surfaces produit modifiables.

L1 est une première boucle connectée, pas la personnalisation générale. Montrer le périmètre deux séances/semaine et sept contextes lorsque pertinent. Préparer les dépendances de généralisation dans SPRINT_REPORT sans code ou admission SCI.

Le suivi terminal inclut l’identité du futur paquet iPhone, les preuves à produire et les actes de signature/installation/DATA réellement nécessaires; aucun build signé ni installation autorisé ici.


## État d’exécution consolidé - 19 décembre 2026
- I0 PASS : base/pins/leases, worktree isolé, un transfert nominatif préservé.
- I1/I2 : implémentation et RED/GREEN ciblés effectués; la composition reste candidate, non acceptée artistiquement.
- I3 FAIL : même SET conservé et relu, statut de Journal masqué par ACK local. Aucun correctif du Journal autorisé par le scope actuel. Témoins conservés; pas de test ignoré ou assertion supprimée.
- I4 PARTIAL : 16 candidats Linux épinglés, preuve de sources native et web 6/6; clavier et préférences iOS simulés observés. Pas de baseline officielle ni recette physique.
- I5 HOLD : revue indépendante avec défaut de relecture ouvert; aucune gate de commit/CI/merge satisfaite par substitution. Préparation iPhone seulement.

La méthode de comparaison Linux emploie la liste réellement collectée des IDs et un filtre non ancré sur le titre complet Playwright. L’essai initial avec filtre ancré a exécuté aussi les seize comparaisons non admises : leurs refus sont conservés comme preuve, pas reclassés en succès. Toute future génération officielle attend l’autorité PO explicite.


### Amendement20 - état de convergence
Défaut I3 initial corrigé sous GOdistinct20; Root et Journal RED→GREEN. Broad219PASS, TypeScriptPASS. Revue indépendante +1Important corrigé par TDD. I4 demeure en attente du jugement PO des références/pixels. Commit/PR/CI/merge et installation ne sont pas déclarés acquis.


## Convergence après admission fonctionnelle du20 décembre2026
Source17 corrigé `4e717f7d560b965461e689c01cbaf917e4476cd2d7b6954f450c4e1e8d1ed8b9` inchangé depuis la revue finale indépendante :0Critical/0Important/0Minor établi. Acte scoped `L1-FUNCTIONAL-PIXEL-ACCEPTANCE-20261220` enregistré. Les16 références officielles sont désormais générées par le test nominatif dans le renderer épinglé, après jugement PO. La génération ciblée finale reproduit les16 SHA des candidats admis; le bruit couleur initial reste conservé dans les preuves, sans changement de tolérance.90 PNG et métadonnées historiques inchangés.

Recontrôle local :219/219 tests mobiles (14 suites), TypeScriptPASS,47 gardesPASS, RuffPASS, budget260≤548, spec_protocolPASS et OpenSpec strictPASS. Les preuves natives sont celles du simulateur iOS, pas une recette physique. La comparaison complète et la CI du HEAD de livraison doivent encore être constatées; aucun résultat anticipé.

I0–I3 et revue source : exécutés. I4 : références fonctionnelles admises, réserves natives/focus/AX/grande fonte conservées. I5 : intégration en cours sous GOV-MERGE-01; commit/PR/CI/merge ne sont pas déclarés acquis par ce texte. T17/T18 physiques restent UNKNOWN. Aucune signature, installation, DATA ou publication autorisée.


## Résolution du plan de construction après merge de code
Les coches ci-dessus consignent la réalisation ou la disposition bornée des tâches de construction et de preuve décrites dans SPRINT_REPORT/REVIEW, non une acceptation utilisateur. Services canoniques en série26PASS; mobile affecté243PASS; CI du code1807PASS+TypeScript,120visuels et5shards backendPASS. La qualification native reste limitée aux observations conservées; fonte/focus exhaustifs, appareils physiques et lecteurs d’écran non observés restent UNKNOWN. L’item physique réserve PRODUCT_ACCEPTED, il ne déclare pas de recette exécutée.

L’archivage intervient après le merge de code, pour synchroniser les cinq exigences déjà admises. La CI canonique du code et les gates du closeout restent obligatoires avant intégration du closeout; aucun résultat n’est déduit de cet archivage ou des coches. La phase de livraison finale est vérifiée dans les reçus liés par CLOSEOUT.md.
