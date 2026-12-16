# Carnet de séance R2 — plan d’exécution consolidé

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans après GO BUILD explicite. Ce plan consolide le plan accepté comme base ; aucun choix artistique nouveau ni micro-GO entre incréments.

**Goal:** qualifier la boucle retrouver une séance → saisir une série → comprendre son enregistrement → retrouver le même fait, avec une expérience transversale et les autorités actuelles.

**Architecture:** une famille de composants de présentation, les contrôleurs/ports/API existants.22chemins produit,20tests,3banc et16références futures, inchangés. Nom RESUME descriptif lié au propriétaire/séance/profil ; ConnectedApp limité aux imports de présentation et cette projection. Aucune source de vérité nouvelle.

**Tech Stack:** React Native0.88.0, React19.3.0, Expo58.0.17, TypeScript6.0.3, Jest30.5.2 épinglés. Pas d’ajout de dépendance, runtime ou workflow.

**Spec:** openspec/changes/archive/2026-12-16-product-experience-reset/design.md, BUILD_SCOPE.md/json, CONTRACT_RECONCILIATION.md et specs/mobile/training-experience/spec.md, révisionR2. Direction acceptée avec amendements ; R2 admise ; BUILD_NOT_AUTHORIZED.

## Global Constraints

O01–O16, identités, UUID, unités, versions, permissions, START/SET/FINISH, refus, UNKNOWN, temps, TIME-01, SCI et provenance inchangés. Aucun writer, contrôleur, API, schéma ou historique modifié. Aucun nouveau cache ou requête de libellé. Ni compte à rebours fictif comme preuve, ni ACK promu en relecture. Un seul parcours et une seule livraison gouvernée ; aucune baseline V1 réécrite, ni candidat V2 modifié. Pas de commit, merge, APK/OTA/release/DATA au titre du présent document.

## Review Focus

1. Compteur fini, repos prescrit ou ACK confondu avec permission de continuer.
2. Vérification d’une intention et réessai de lecture fusionnés, avec promotion d’autorité au toucher.
3. S1/set29/fait source confondu avec S2/set30 ou un fait antérieur à recopier.
4. Perte d’un callback Legacy (notamment onPressIn), d’une unité ou d’une version lors du portage.
5. Succès technique isolé présenté comme réussite sans aide de la boucle principale.

## Cadence et vérification

Après futur GO : I0→I5 en continu. À chaque incrément, check_scope sur le diff réel, RED→GREEN pertinent, TypeScript et broad ciblé des consumers affectés selon le tier. Réutiliser les preuves inchangées ; pas de full sweep systématique ni de répétition de suites sans nouvelle modification. Les listes de fichiers ci-dessous sont l’affectation exhaustive de BUILD_SCOPE.json. Les témoins de parité déjà verts restent des caractérisations avant/après ; ne pas fabriquer un échec métier. Un import absent ne compte pas comme RED comportemental : établir le squelette puis constater une assertion de composition/interaction réellement en échec. Les checks natifs/physiques indisponibles restent UNKNOWN et limitent le verdict ; ils ne sont pas remplacés par un screenshot web.

Avant pixels natifs acceptés : checkpoints privés de patch/empreintes, pas de commit UI pour lancer une CI anticipée. Après toutes les portes : une PR cohérente et GOV-MERGE-01 sous son autorisation applicable ; aucun GO MERGE routinier supplémentaire pour un build effectivement autorisé.

### I0 — Admission et preuves de parité initiales

**Files:**
- Documentation de change / convergence uniquement.



**Interfaces:** consomme acte de R2 admis puis GO BUILD distinct ; état canonique/leases/manifests et inventaire des ports ; produit base fraîche, ancien code protégé et scénarios reçus gelés.

- [ ] Reconfirmer canonique et leases CP4/G1-A/V2 ; transférer seulement ce que le GO couvre. Vérifier les empreintes avant/après. Lire l’allowlist et consigner les callbacks/permissions/lectures/horloges existants.
- [ ] Définir les fixtures fraîches du futur natif, leurs vrais IDs/UUID et oracles ; la fixture29/30 sert seulement à la conception. Aucun replay historique.
- [ ] Appliquer seulement les amendements visuels déjà admis après GO, sans toucher aux autorités. Geler les témoins négatifs avant code.
- [ ] **Preuve de sortie :** Manifest de base, parité initiale et absence de collision de lease ; aucune assertion de qualification rétroactive.

### I1 — Fondation de présentation

**Files:**
- Produit : `clients/mobile/src/ui/experience/tokens.ts`
- Produit : `clients/mobile/src/ui/experience/Action.tsx`
- Produit : `clients/mobile/src/ui/experience/ExperienceScreen.tsx`
- Produit : `clients/mobile/src/ui/experience/ValuePair.tsx`
- Produit : `clients/mobile/src/ui/experience/ReceiptStatus.tsx`
- Produit : `clients/mobile/src/ui/experience/SessionOutline.tsx`
- Produit : `clients/mobile/src/ui/experience/FactRow.tsx`
- Test : `clients/mobile/src/ui/experience/tokens.test.ts`
- Test : `clients/mobile/src/ui/experience/Action.test.ts`
- Test : `clients/mobile/src/ui/experience/ExperienceScreen.test.ts`
- Test : `clients/mobile/src/ui/experience/ValuePair.test.ts`
- Test : `clients/mobile/src/ui/experience/ReceiptStatus.test.ts`
- Test : `clients/mobile/src/ui/experience/SessionOutline.test.ts`
- Test : `clients/mobile/src/ui/experience/FactRow.test.ts`


**Interfaces:** consomme props et callbacks contrôlés, états déjà dérivés ; produit 7composants sans réseau, horloge métier ni stockage.

- [ ] RED tests de ValuePair/FactRow : vide≠0,17,5/9 typés, MACHINE_DISPLAY_KG/PER_IMPLEMENT/TOTAL_EXTERNAL, indices1-based et même unité ; aucun remplissage depuis une référence.
- [ ] RED ReceiptStatus : pending/inflight/ACK/readback/refused/resolved/removed/unqualified distincts ; ni bouton ni couleur ne promeut la preuve. RED Action : onPressIn transmis séparément de onPress.
- [ ] GREEN composants de présentation seulement, selon signatures de BUILD_SCOPE. Conserver les ratios, cibles, reflow et refs natives.
- [ ] **Preuve de sortie :** 7tests de fondation et TypeScript ; sortie pure, pas de permission ajoutée, pas de changement de DTO.

### I2 — Retrouver et reprendre

**Files:**
- Produit : `clients/mobile/src/ui/library/LibraryScreen.tsx`
- Produit : `clients/mobile/src/ui/library/LibraryHost.tsx`
- Produit : `clients/mobile/src/ui/mission/MissionCockpitScreen.tsx`
- Produit : `clients/mobile/src/ui/mission/MissionCockpitFrame.tsx`
- Produit : `clients/mobile/src/ui/mission/MissionActionHost.tsx`
- Produit : `clients/mobile/src/routes/_layout.tsx`
- Produit : `clients/mobile/ConnectedApp.tsx`
- Test : `clients/mobile/src/ui/library/LibraryScreen.test.ts`
- Test : `clients/mobile/src/ui/library/LibraryHost.test.ts`
- Test : `clients/mobile/src/ui/mission/MissionCockpitScreen.test.ts`
- Test : `clients/mobile/src/ui/mission/MissionActionHost.test.ts`
- Test : `clients/mobile/src/native/shellNav.test.ts`
- Test : `clients/mobile/src/sync/libraryConnectedApp.test.ts`


**Interfaces:** consomme MISSION confirmée, ports de bibliothèque et callbacks existants ; produit séance reconnaissable, UNKNOWN et indisponible lisibles.

- [ ] RED LibraryScreen/Host/libraryConnectedApp : métadonnée bonne ou incompatible (propriétaire/séance/profil), nom absent, lecture précédente ; aucune requête nouvelle ou identité créée.
- [ ] RED intentions distinctes : VerifyStart≠RetryLibrary ; UNKNOWN reste inconnu après échec de lecture ; propriétaire retrouvé demande adoption explicite ; zéro nouveau START et aucune liste vide fabriquée.
- [ ] GREEN consumers Programmes/MISSION/NativeTabs ; mêmes chemins et actions ; labels/symboles n’accordent aucun lancement. ConnectedApp reste limité au wiring prévu.
- [ ] **Preuve de sortie :** Tests de cet incrément, TypeScript, broad LibraryResource/Opening et shell/MISSION en lecture seule ; pas de nouvelle demande d’autorisation interne.

### I3 — Série et niveaux de preuve

**Files:**
- Produit : `clients/mobile/src/ui/TrainingExecutionScreen.tsx`
- Produit : `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx`
- Produit : `clients/mobile/src/ui/contextual/ContextualInstrument.tsx`
- Test : `clients/mobile/src/ui/TrainingExecutionScreen.test.ts`
- Test : `clients/mobile/src/ui/contextual/ContextualInstrument.test.ts`


**Interfaces:** consomme permissions et preuves existantes, ports Legacy/V3 ; produit instrument de série fidèle à ses autorités.

- [ ] RED : repos prescrit90s, durée observée absente ; timer de présentation à0 ou ACK seul ne donne pas WORK. REST_TIME_UNKNOWN/WAIT_SYNC/SETUP/OBSERVATION_ONLY/COMPLETE restent ceux du domaine ; pas de fait passé présenté comme nouvelle consigne.
- [ ] RED parité Legacy/V3 : press-in, validation, skip, substitution, sortie, refus ; même UUID/payload/expected_revision. Un transport retenté de la même opération n’est pas un deuxième SET logique ; aucun nouvel automatisme ajouté.
- [ ] GREEN remplacer seulement la composition des3consumers de cet incrément. Garder workPermissionV3, eventTime, les horloges, contextTarget et récupération intacts ; aucune nouvelle comparaison.
- [ ] **Preuve de sortie :** Tests Action/ContextualInstrument/TrainingExecution + TypeScript ; broad autorités temporelles, unités et contrôleurs existants sans édition. STOP si un correctif causal hors scope est requis.

### I4 — Même fait dans la mémoire et suite admissible

**Files:**
- Produit : `clients/mobile/src/ui/TrainingCompleteScreen.tsx`
- Produit : `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx`
- Produit : `clients/mobile/src/ui/history/TrainingHistoryScreen.tsx`
- Produit : `clients/mobile/src/ui/history/SessionFactsScreen.tsx`
- Produit : `clients/mobile/src/ui/history/HistoricalFactsInstrument.tsx`
- Test : `clients/mobile/src/ui/TrainingCompleteScreen.test.ts`
- Test : `clients/mobile/src/ui/plan/planV3History.test.ts`
- Test : `clients/mobile/src/ui/history/TrainingHistoryScreen.test.ts`
- Test : `clients/mobile/src/ui/history/SessionFactsScreen.test.ts`
- Test : `clients/mobile/src/ui/experience/journeyContinuity.test.ts`


**Interfaces:** consomme états et faits issus des mêmes autorités ; produit boucle technique de bout en bout et suite conservatrice.

- [ ] RED journal pending et ACK : pas de coche de relecture ; conserver unités, date/estimated/adjusted/version. Même valeur sur autre set ou propriétaire ne compte pas comme le même fait.
- [ ] RED journeyContinuity : retrouver/reprendre→saisir→pending→ACK→état courant relu→retrouver le même UUID/set/révision. Interrompre puis réconcilier la même commande ; compter requêtes transport et commandes logiques séparément ; aucune double application.
- [ ] GREEN mémoire, orientation et bilan ; continuation uniquement via permission actuelle. S2 non renseignée ne reçoit pas17,5/9 depuis S1. Correction et résolution de refus restent explicites, jamais renvoi automatique d’un ancien fait.
- [ ] **Preuve de sortie :** 5tests de cet incrément + TypeScript ; broad histoire, planV3Workout/firstUseV3/planV3Journal/contextual en lecture seule. Succès de la boucle technique distinct de compréhension humaine.

### I5 — Convergence native et livraison unique

État courant (acte16décembre) :14références Linux normales conditionnelles, deux dossiers natifs grande fonte séparés ; deux faux200 rejetés et archivés. Nouveau chemin de test autorisé : `clients/mobile/visual-contract/visual.spec.ts`.

**Files:**
- Documentation de change / convergence uniquement.

- Banc : `clients/mobile/src/ui/contract/ExperienceJourneyFixture.tsx`
- Banc : `clients/mobile/src/ui/contract/fixtures.ts`
- Banc : `clients/mobile/src/ui/contract/ContractFixture.tsx`

**Interfaces:** consomme code exact, fixtures fraîches et preuves I0–I4 ; produit un dossier natif, puis une seule livraison si toutes les portes passent.

- [ ] Reconfirmer BENCH_READY, source du bundle exécuté et montage du consumer ; aucun profil/installation Android implicite. Reprendre les appareils disponibles sans campagne métier sur un banc non réactif.
- [ ] Capturer la boucle principale et les contre-exemples à360/480,100/160/200%, IME/focus réels. Références nouvelles seulement après jugement pixels PO et renderer Linux épinglé. Ni web ni prototype = recette native.
- [ ] Revue indépendante de tout le diff, zéro Critical/Important ouvert ; checks prescrits, CI exacte et livraison gouvernée après pixels. Aucun merge d’incrément incomplet, aucun contournement de gate.
- [ ] **Preuve de sortie :** Recette sans assistance sur appareils réels sous autorisations applicables : premier geste, erreurs, hésitations, aide et compréhension local/ACK/relu. UNKNOWN/FAIL conservés. Pas de PMF, release ou DATA déduit.

## Commandes de vérification futures

Depuis clients/mobile, pour chaque fichier test de l’incrément : `npm test -- --runInBand <chemins relatifs nommés ci-dessus>` puis `npm run typecheck`. Choisir le broad avec `rg --files` autour des consommateurs modifiés et le verdict de check_scope ; pas de suite globale préventive. Les contrôles de protocole/OpenSpec/sécurité et CI obligatoires restent inchangés.

Contrôle de frontière : aucun import de prototype HTML, de contrôles data-scene/AUREN_DESIGN, de .superpowers ou d’un worktree non canonique dans le produit. Les scénarios de présentation du banc ne sont pas une autorité d’exécution ; aucun callback de démonstration ne remplace un port produit.

## Self-review de la consolidation

A couvert dans I1/I3/I4 ; B dans I2/I3/I4 ; C dans l’affectation exhaustive I0–I5 et les portes communes ; D dans les fixtures gelées et I1/I4 ; E dans I4/I5 avec verdicts technique/utilisateur distincts. Les signatures et listes de chemins restent celles de BUILD_SCOPE ; les22produit et20tests sont chacun affectés une seule fois. Aucun nouveau choix artistique, nouveau contrat métier, nouvelle dépendance ou nouvelle autorisation n’est inféré.

**Arrêt actuel :** R2 admise ; GO BUILD distinct encore attendu. Ne pas commencer I0 d’exécution ou appliquer les contrats canoniques à partir du présent acte de design.

## Consigne du retest de la tâche principale

Le modérateur donne une tâche écrite et les valeurs fictives, sans nommer les boutons ni montrer où toucher : « Retrouvez votre entraînement commencé, notez cette réalisation fictive puis retrouvez ce qui a été enregistré. » La question de compréhension est ouverte : « Que s’est-il passé et que pouvez-vous faire maintenant ? » Classer ensuite la réponse contre la preuve locale/ACK/lecture réellement disponible. Ne pas enseigner ces trois niveaux pendant la tâche.

L’observateur compte erreurs et hésitations, consigne l’aide éventuelle et vérifie le même tuple de fait. Les mesures de temps de tâche servent à l’UX et ne deviennent jamais des durées de repos observées ou une autorité TIME-01. Aucun résultat participant n’existe dans cette révision.


## Acte de démarrage
GO BUILD CARNET-R2-GO-BUILD-20261215 enregistré ; exécution I0–I5 autorisée, sous invariants et gates du plan. Les mentions d’attente ci-dessus décrivent sa préparation historique.


## I5 — amendement exécutif autorisé du16décembre2026

Unique nouveau chemin : clients/mobile/visual-contract/visual.spec.ts. Les16références conditionnelles historiques deviennent14normalesLinux conditionnelles + deux dossiers natifs grande fonte séparés ; les deux anciensPNG200 restent NOT_ADMITTED_ARCHIVED. Aucun changement esthétique ou de workflow.

1. Reconfirmer base/48sources/DM9/leases et les77baselines ; enregistrer l'acte.
2. RED : démontrer consumer non couvert, Editing non préparé, référence absente/non acceptée, faux200 non refusé.
3. GREEN des gardes :14IDs nominatifs, racine attendue,17,5/9/focus/unité ; refus des négatifs, métadonnées manifeste/digest/PNG cohérents. Ces contrôles synthétiques ne sont jamais une approbationPO.
4. Rejouer les77historiques inchangés. Exécuter les14comparaisons réelles ; absence d'admission humaine = refus attendu, pas un fauxPASS ni une baseline créée. Conserver les captures privées prêtes au jugementPO.
5. Contrôles de scope/protocole/TS et broad affecté selon check_scope, revue indépendante unique et dossier terminal. Les preuves natives disponibles restent distinctes, sans nouvelle investigationAX.

Les étapes de référence/commit/PR/CI deI5 restent conditionnelles au jugementvisuel et aux gates existantes. Pas de microGO ni de baseline anticipée.


## I5 — admission visuelle et raccordement final autorisés
Acte CARNET-I5-VISUAL-ACCEPTANCE-20261216 :14pixelsnormaux ACCEPT_SCOPED ; refus200 etréserves natives conservés. Nouveaucode limité à tests/test_visual_contract_governance.py. Après transfert exactdevisual.spec entre V2/R2, RED/GREEN desgardes de famille/égalité/metadata/IDs, regeneration14 danspin etparité auxSHAacceptés, inscriptionofficielle14+manifeste+contrat, contrôlesetrevuefinale, PR/CIduHEADréel etmerge gouverné si prêt. Les réserves physiques ne deviennent pasPASS et aucune release ne découle del'intégration.

## I5 — amendement REL-03 autorisé le 16 décembre 2026

Préflight source50/base/leases → conserver RED CI49814563660 et reproduire localement le seul test → appliquer le patch exact976f7080 dans `tests/test_qa_delivery_pipeline.py` → GREEN suite ciblée et broad release → contrôles scope/protocole/OpenSpec/sécurité → revue indépendante du delta avec contexte de la revue complète → nouveau HEAD/CI puis GOV-MERGE-01 si readiness. Aucun produit, manifeste ni assertion supplémentaire à modifier.
