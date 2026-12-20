# L1 — BUILD_SCOPE et plan d’exécution proposé

Statut : BUILD AUTORISÉ le 19 décembre 2026; intégration HOLD. Acte enregistré `PRODUCT-INTEGRATION-FIRST-USE-GO-BUILD-20261219`. Base `81450c0007b2fa3d8e3b75e31e726785f71953cd`.
Scope SHA-256 (JSON canonique trié, UTF-8 compact) : `6f7d24b52e714fde7780eac807568c3231c2507236ab8cd6aa91681e14908d9b`.

## Brainstorming / Options / Risques / Choix retenu

Option 1 : copier l’onboarding laboratoire — rejetée, ses données ne sont pas le produit connecté.
Option 2 : rebâtir un store profil et raccorder BODY — rejetée pour L1, nouveau contrat scientifique et de provenance requis.
Option 3 : une entrée de préparation connectée, valeurs relues sous leurs autorités, et une preuve verticale jusqu’au Journal — retenue.
Risques : personnalisation apparente, faux succès après changement de génération, double commande, divergence de fixtures et baselines, concurrence de lease. Les tests T01–T18 pincent ces risques.

## Allowlist nominative

### Cinq fichiers produit existants

- `clients/mobile/ConnectedApp.tsx` — Raccorder la vue de profil/préparation aux ports possédés existants; navigation et tickets de génération uniquement. Aucun changement de contrôleur.
- `clients/mobile/src/ui/mission/MissionActionHost.tsx` — Rendre le départ/reprise identifiable et le bénéfice de la mémoire musculaire compréhensible; callbacks identiques.
- `clients/mobile/src/ui/account/AccountPages.tsx` — Ajouter le résumé de préparation connecté dans ce fichier existant et son entrée Profil, avec sources et états explicites.
- `clients/mobile/src/ui/account/TrainingPreferencesScreen.tsx` — Distinguer préférence V1 enregistrée et admissibilité V3; présentation Carnet locale et retour au point d’entrée.
- `clients/mobile/src/ui/plan/PlanV3FirstUseScreen.tsx` — Rendre accessibles les informations V3, la préparation et la proposition; réutiliser les méthodes actuelles et les rencontres de calibrage.

### Cinq fichiers de tests de présentation/intégration

- `clients/mobile/src/sync/connectedApp.test.ts` — extension ciblée, assertions historiques préservées.
- `clients/mobile/src/ui/mission/MissionActionHost.test.ts` — extension ciblée, assertions historiques préservées.
- `clients/mobile/src/ui/account/trainingProfileOverview.test.ts` — création proposée.
- `clients/mobile/src/ui/account/trainingPreferencesScreen.test.ts` — extension ciblée, assertions historiques préservées.
- `clients/mobile/src/ui/plan/planV3FirstUse.test.ts` — extension ciblée, assertions historiques préservées.

### Banc et garde existante : cinq chemins

- `clients/mobile/src/ui/contract/FirstUseJourneyFixture.tsx` — nouveau module de fixtures, uniquement banc.
- `clients/mobile/src/ui/contract/fixtures.ts`
- `clients/mobile/src/ui/contract/ContractFixture.tsx`
- `clients/mobile/visual-contract/visual.spec.ts`
- `tests/test_visual_contract_governance.py`

La lecture du garde canonique montre qu’un nouvel ID visuel ne passe pas sans raccordement explicite au validateur : ce chemin est inclus maintenant, pas demandé tardivement. Étendre la famille `CONNECTED-FIRST-USE-L1` séparément de Carnet-R2. Aucun ajout à CARNET_IDS, aucune réinterprétation de ses deux faux 200 %. Le contrôle unknown-route et les 76 PNG V1 + 14 PNG Carnet restent strictement inchangés. Le test Playwright reste dans visual.spec.ts, seul fichier exécuté par la configuration actuelle; aucun workflow nouveau.

### Références futures conditionnelles : 17 chemins

- `clients/mobile/visual-contract/baselines/manifest.json`
- `clients/mobile/visual-contract/baselines/first-use-mission-first-use-360.png`
- `clients/mobile/visual-contract/baselines/first-use-mission-first-use-480.png`
- `clients/mobile/visual-contract/baselines/first-use-profile-readback-360.png`
- `clients/mobile/visual-contract/baselines/first-use-profile-readback-480.png`
- `clients/mobile/visual-contract/baselines/first-use-profile-insufficient-360.png`
- `clients/mobile/visual-contract/baselines/first-use-profile-insufficient-480.png`
- `clients/mobile/visual-contract/baselines/first-use-preparation-editing-360.png`
- `clients/mobile/visual-contract/baselines/first-use-preparation-editing-480.png`
- `clients/mobile/visual-contract/baselines/first-use-proposal-ready-360.png`
- `clients/mobile/visual-contract/baselines/first-use-proposal-ready-480.png`
- `clients/mobile/visual-contract/baselines/first-use-proposal-refused-360.png`
- `clients/mobile/visual-contract/baselines/first-use-proposal-refused-480.png`
- `clients/mobile/visual-contract/baselines/first-use-start-unknown-360.png`
- `clients/mobile/visual-contract/baselines/first-use-start-unknown-480.png`
- `clients/mobile/visual-contract/baselines/first-use-read-unavailable-360.png`
- `clients/mobile/visual-contract/baselines/first-use-read-unavailable-480.png`

Ces PNG ne sont ni créés, ni acceptés, ni ajoutés au manifeste par cette préparation. Après rendu candidat, jugement PO explicite puis génération dans l’image épinglée. Les métadonnées d’autorité ne peuvent pas être fabriquées par le validateur. Le manifeste ne peut recevoir que les seize lignes nouvelles; ses lignes historiques restent byte-sémantiquement inchangées et les PNG historiques byte-identiques.

### Documents de gouvernance nominatifs

- `openspec/changes/product-integration-first-use/proposal.md`
- `openspec/changes/product-integration-first-use/design.md`
- `openspec/changes/product-integration-first-use/tasks.md`
- `openspec/changes/product-integration-first-use/BUILD_SCOPE.md`
- `openspec/changes/product-integration-first-use/SOURCE_PINS.json`
- `openspec/changes/product-integration-first-use/FILE_LEASES.json`
- `openspec/changes/product-integration-first-use/AUTHORIZATION.md`
- `openspec/changes/product-integration-first-use/SPRINT_REPORT.md`
- `openspec/changes/product-integration-first-use/REVIEW.md`
- `openspec/changes/product-integration-first-use/CLOSEOUT.md`
- `openspec/changes/product-integration-first-use/specs/mobile/connected-first-use/spec.md`
- `docs/superpowers/plans/2026-12-19-product-integration-first-use.md`
- `docs/strategy/SPEC_REGISTRY.md`
- `docs/strategy/AUREN_VISUAL_CONTRACT.md`
- `openspec/specs/mobile/connected-first-use/spec.md`

SPEC_REGISTRY : une seule entrée du change. AUREN_VISUAL_CONTRACT : ajout local de la famille et des seize références futures, aucun déverrouillage global. La spec canonique connected-first-use est synchronisée seulement après le delta OpenSpec et les gates applicables, selon la procédure existante; aucun amendement prématuré d’une spec de domaine.

### Sources expressément en lecture seule

API clients, firstUseV3, planV3Journal, sync engine, PlanV3Host, LibraryHost, TrainingExecutionScreen, PlanV3ExecutionScreen, Journal, contrôleurs partagés, payloads, UUID, TIME-01, SCI, SQL et stockage. App/OnboardingFlow/lab/profile, thèmes/tokens globaux, package/lock, workflow et scripts CI inchangés. Aucune donnée réelle ni opération distante.

## Leases, propriétaires et base

Le propriétaire proposé est `product-integration-first-use`, pas un transfert implicite de toutes les capacités. Les chemins produit du lot ne chevauchent pas les allowlists actives CP4 et V2 lues. ConnectedApp est partagé : interdire tout deuxième écrivain même si un ancien snapshot documentaire le cite.

Un chevauchement nominatif est déjà connu : `clients/mobile/src/ui/contract/ContractFixture.tsx`, réservé par Active Set V2. Le GO proposé inclut uniquement le transfert de ce chemin vers L1, après preuve de l’autorité sur les registres et préservation de ses octets V2 actuels, tests et reçus. Aucun autre chemin V2 ni diagnostic firstUseV3/planV3Journal n’est transféré. Le transfert antérieur de visual.spec.ts vers Carnet est conservé comme acte historique; vérifier que Carnet est bien CLOSED + CLEANED et qu’aucun nouveau détenteur n’a acquis ce chemin.

Les SHA des trois registres lus figurent dans 03_MATRICE_ET_PINS.json. Une copie ACTIVE archivée n’est pas un écrivain actuel. À I0, reconstruire l’intersection des registres réellement autoritaires et des worktrees, avec leurs propriétaires; transférer seulement si les autorités sont établies. Sinon HOLD sur le raccordement du banc, sans modifier un registre étranger ni forcer la libération.

## Interfaces proposées : présentation seulement

Dans AccountPages.tsx, exporter `TrainingPreparationOverview(p: TrainingPreparationOverviewProps): React.ReactElement`.

`TrainingPreparationOverviewProps` : `declarations: DeclarationsV3 | null`, `loading: boolean`, `notice: string | null`, `onReload: () => void`, `onPreferences: () => void`, `onPreparation?: () => void`, `onResume?: () => void`, `onBack: () => void`.

Importer `DeclarationsV3` en type-only depuis api/blueprintV3. Les propriétés optionnelles signifient uniquement qu’un handler déjà autorisé a été fourni par la racine; la vue n’infère aucune permission à partir de la complétude. Aucun nouvel état de domaine dans ces props. Lire les FactV3 avec declaredFact; ne pas caster un UNKNOWN en KNOWN. Les métadonnées exposées restent celles du DTO reçu.

AccountSettingsScreen reçoit `onPreparation?: () => void`, ajout optionnel conservant les appels existants. ConnectedApp ajoute une vue locale de préparation au routage de compte et sa lecture via `FirstUseV3Controller.load()`. Capturer auth.revision, le journal et l’instance active avant await; refuser un résultat devenu étranger. Pas de controller recréé, reset, nouvelle identité, écriture de préférence au montage ni sauvegarde de draft de calibrage simplement pour afficher le résumé. PlanV3Host reste inchangé; ouvrir le parcours via les callbacks/gardes existants seulement. Si l’autorité MISSION ne fournit pas la commande, expliquer la limite et permettre la lecture, sans contourner le refus.

Dans PlanV3FirstUseScreen, ne changer que la composition, le dévoilement des données et les libellés. Réutiliser saveDeclarations/load/evaluate/ack/reconcileStart/retry explicites déjà câblés. Le nombre de contextes et les raisons viennent du serveur. Aucun nouveau champ obligatoire ni nouvelle valeur implicite. TrainingPreferencesForm garde son Editor et tous ses callbacks; une sauvegarde V1 n’est pas libellée « Programme prêt ».

MISSION : primary_action courant → verbe visible précis. FIRST_USE « Préparer mon entraînement », RESUME « Reprendre la séance », vérification « Vérifier la demande » seulement si correspondant au handler actuel. Le titre reste un titre; le CTA peut être une surface tactile unique mais ne doit pas créer deux cibles axiales déclenchant la même commande. Navigation secondaire « Voir mes séries par muscle », sans calcul musculaire ajouté.

## Amendement visuel local proposé

Composition du premier usage et du profil uniquement; réutilisation des tokens Carnet déjà livrés. Aucune nouvelle couleur globale ni primitive LOCKED réécrite. Autoriser les surfaces locales à emprunter Action/ExperienceScreen plutôt que l’ancienne présentation de formulaire; garder les contrats de focus, gestion du clavier, erreurs et permissions. Une incompatibilité de primitive partagée requiert HOLD du delta, pas sa modification opportuniste.

Les seize références représentent huit états à 360 et 480 CSS px, hauteur 844 dans le renderer Linux. Elles ne prouvent ni dp natif, ni Dynamic Type. Les captures iPhone/Android gardent leur viewport et fonte réellement mesurés. Aucun Linux200 ni CSS zoom promu en preuve native.

## Matrice RED/GREEN à exécuter après GO

Tous les résultats restent NON EXÉCUTÉS dans ce dossier. Le rouge doit porter sur l’assertion fonctionnelle attendue, pas seulement un import cassé. Les échecs historiques sont conservés.

- **T01 — MISSION vierge / compte existant** (composant, `MissionActionHost.test.ts`) : Primaire Préparer mon entraînement ou Reprendre la séance, selon l’action actuelle reçue. Le titre reste descriptif; un seul déclencheur dominant.
- **T02 — Ancienne session COMPLETE conservée** (intégration, `connectedApp.test.ts`) : Ne pas remettre le compte à zéro; lecture des déclarations et du Journal, sans nouveau START au montage.
- **T03 — Profil connu / partiel** (composant, `trainingProfileOverview.test.ts`) : Afficher la valeur et sa provenance ou le manque réel; aucun zéro ni valeur laboratoire substitué à UNKNOWN.
- **T04 — Profil en erreur / owner A→B** (intégration, `connectedApp.test.ts`) : Pas de donnée de A après changement; refus du retour asynchrone et réessai de lecture distinct d’une commande.
- **T05 — Déclarations minimum V3** (composant+service, `planV3FirstUse.test.ts`) : Déclarer explicitement cadre/objectifs/2 séances/budgets/limitations admis; relire source_revision; le DTO reste celui du client existant.
- **T06 — Préférences V1 mises à jour** (composant+intégration, `trainingPreferencesScreen.test.ts`) : Écho serveur V1 seul; ancienne évaluation V3 non promue; retour à la préparation et lecture actuelle avant proposition.
- **T07 — Sauvegarde inconnue** (intégration, `connectedApp.test.ts`) : Vérifier la même opération; zéro PUT/START automatique lors du réessai de lecture, double tap ou remount.
- **T08 — Calibrage incomplet** (composant+service, `planV3FirstUse.test.ts`) : Nombre/contexte manquant issus des capacités et déclarations; ni disponibilité matérielle ni anciennes observations ne deviennent binding positif.
- **T09 — Proposition SCI admise / temps incertain** (composant+service, `planV3FirstUse.test.ts`) : Deux séances et 7 contextes selon fixture canonique; ACK temporel distinct puis permission actuelle; aucune permission obtenue par transition visuelle.
- **T10 — Hors périmètre SCI / bundle absent** (composant+service, `planV3FirstUse.test.ts`) : Refus ou insuffisance exacts; aucune charge, fréquence compatible ou source scientifique de fallback fabriquée.
- **T11 — START UNKNOWN** (intégration, `connectedApp.test.ts`) : Même request_id et reçu; pas de deuxième START lors de navigation vers Profil puis retour.
- **T12 — Reprise Legacy / V3** (intégration, `connectedApp.test.ts`) : Callbacks et identités inchangés, permission identique avant/après; aucune nouvelle action à partir de la sélection.
- **T13 — Une série puis Journal** (intégration+E2E natif, `connectedApp.test.ts`) : Owner/session/se/set/op_id/révision stables; SET une fois; ACK non relu distinct du fait relu; même fait retrouvé et valeurs identiques.
- **T14 — Accès mémoire musculaire** (composant+natif, `MissionActionHost.test.ts`) : Entrée Voir mes séries par muscle, navigation identifiable; zéro SET/START sur tap; absent ≠ récupéré.
- **T15 — Clavier / grande fonte / focus** (composant+natif, `planV3FirstUse.test.ts`) : Brouillon conservé, champ/unité/commande visibles, retours focus réels; aucun pourcentage natif revendiqué sans mesure.
- **T16 — Banc visuel / admission** (garde+banc, `test_visual_contract_governance.py + visual.spec.ts`) : 16 IDs exacts, racine attendue, baseline manquante/non acceptée/dupliquée refusée; historique inchangé; pas de faux Linux200.
- **T17 — Première tâche sans aide** (physique, `protocole iPhone`) : Observer premier geste, hésitations, erreurs et compréhension des certitudes avant tout coaching; aucune aide reclassée comme succès autonome.
- **T18 — Source installée** (physique, `protocole iPhone`) : Bundle signé/hash/URL backend comparés au candidat; installation historique différente ne prouve pas le nouveau consumer.

## Recette iPhone et décision produit

Préconditions : nouveau code effectivement installé sous autorisation séparée; binaire/source/signature/backend attestés; sauvegarde et invariance; BENCH_READY positif; compte et fixtures synthétiques explicitement admis; aucune intention en attente non réconciliée. Le profil de signature actuel expire le 26 décembre 2026 à 11:05 UTC; aucune régénération implicite.

1. Montrer Aujourd’hui sans explication : demander de préparer ou reprendre l’entraînement. Noter premier tap, délai, erreurs et hésitations avant coaching.
2. Demander quelles informations sont connues et ce qui manque. L’opérateur doit distinguer profil déclaré, préférence et mesure corporelle.
3. Sur fixture insuffisante, faire expliquer l’absence de proposition. Ne pas fabriquer sept observations pour obtenir le nominal.
4. Sur fixture nominale séparée et admise, vérifier consigne/permission puis démarrer une seule fois si nécessaire; aucune opération préparée automatiquement par le test.
5. Saisir une seule série fictive autorisée, observer local/ACK/relecture et retrouver exactement ce fait au Journal. Comparer les identités non sensibles et révisions.
6. Revenir et reprendre sans duplication; le compte ancien et la fixture neuve restent séparés.
7. Observer clavier, safe areas, scroll, unité et action; utiliser les tailles de fonte natives réellement accessibles, pas leurs équivalents approximés.
8. VoiceOver/TalkBack uniquement sur appareil compatible disponible; sinon UNKNOWN. Aucun PASS par inspection JSX ou UIKit seule.

Six critères PRODUCT_ACCEPTED : chacun reçoit PASS/FAIL/HOLD/UNKNOWN, source, identité, environnement, date et observateur. Réutiliser la recette et les reçus existants; aucune nouvelle gate CI permanente. La réussite sans assistance exige zéro aide pour l’action et l’interprétation du résultat. Un conseil ultérieur ne rétroqualifie pas le premier essai échoué.

## Livraison après GO

Une branche/worktree propre, un change et une livraison cohérente. Incréments I0–I5 internes; aucun commit UI avant exposition et jugement requis, aucun GO routinier supplémentaire. check_scope décide les vérifications locales. Pas de full sweep systématique ni de `pytest -n auto`. CI réelle protégée du HEAD exact obligatoire; Sonar consigné selon son statut consultatif actuel, sans masquer les findings.

Revue indépendante du diff entier et des preuves, sans Critical/Important non disposé selon les règles existantes. Si les pixels sont acceptés et toutes les portes passent : commit/push/PR puis merge commit GOV-MERGE-01, vérification canonique, closeout et nettoyage de ses seuls éléments sans travail unique. Aucun build signé, installation personnelle, cloud PREPARE/UPDATE, activation QA, DATA ou publication inclus.


## Précisions PO du GO BUILD L1 (19 décembre 2026)

Le wireframe 04 est fonctionnel uniquement. La composition et les pixels natifs restent à juger; aucun choix artistique historique n’est automatiquement reconduit. Réutiliser un composant existant est une décision d’implémentation dans l’allowlist, pas une acceptation esthétique. Les cinq surfaces locales restent les seules surfaces produit modifiables.

L1 est une première boucle connectée, pas la personnalisation générale. Montrer le périmètre deux séances/semaine et sept contextes lorsque pertinent. Préparer les dépendances de généralisation dans SPRINT_REPORT sans code ou admission SCI.

Le suivi terminal inclut l’identité du futur paquet iPhone, les preuves à produire et les actes de signature/installation/DATA réellement nécessaires; aucun build signé ni installation autorisé ici.


## Ruling d’exécution - lecture du profil
La vue utilise `read()` sur le même port BlueprintV3Client possédé par l’instance active du contrôleur. `controller.load()` retourne void et ne prouve pas une lecture distante réussie; ses persistances ne constituent pas une preuve de fraîcheur. Le port existant garde le décodeur, le propriétaire et les tickets auth/journal/contrôleur. Aucun contrôleur, endpoint ou chemin produit ajouté. Cette précision ne change pas l’allowlist admise.

## Arrêt I3 observé
Le témoin Root + contrôleurs + SQLite réel conserve un START, un SET et la série en révision serveur 1 après relecture. Le Journal garde pourtant le statut ACK, car sa projection conserve le fait local acquitté à cette révision. `PlanV3JournalScreen.tsx` et `planV3Workout.ts` restent expressément en lecture seule sous ce GO. Aucun correctif hors scope appliqué. Proposition bornée séparée dans REVIEW.md; la gate d’intégration reste FAIL/HOLD, non contournée.


## Amendement autorisé - 20 décembre 2026
GO BUILD L1-JOURNAL-READBACK : ajouter exclusivement
- `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx`
- `clients/mobile/src/ui/plan/planV3History.test.ts`
Le reste du scope original 6f7d24... demeure inchangé. Le Journal cesse d’être en lecture seule uniquement pour cette projection; tous les autres chemins de domaine/API/stockage gardent leur exclusion. Pins de départ et réconciliation nominative de la lease dans FILE_LEASES. Le canonique Carnet a déjà déclaré les anciennes copies G1-A préservées READ_ONLY et libéré sa lease après merge; l’ancien registre et ses sources ne sont pas modifiés.

Options/risques/choix : modifier le helper partagé risquerait de changer le travail autorisé, option rejetée. Retenir une projection pure et locale du Journal, fondée sur le fait serveur décodé, son identité, contexte et révision; conserver séparément l’opération ACK et ses sources. Les données insuffisantes ne prouvent pas une relecture. RED/GREEN du statut, versions ultérieures, mauvaise identité, refus, UNKNOWN et unités. Pas de nouveau design ni nouvelles commandes.


Qualification de présentation : les chemins de banc déjà autorisés (FirstUseJourneyFixture et visual.spec) exposent le vrai Journal dans un supplément de galerie `journal-proof`, sous un ID L1 existant. Aucun nouvel ID de référence ni baseline; les captures normales sans paramètre restent inchangées. Ce supplément n’accorde aucune permission et ne constitue pas un parcours connecté réel. La preuve connectée demeure le test Root + clients/contrôleurs + SQLite réel.


## Disposition courante des conditions visuelles
L’acte L1-FUNCTIONAL-PIXEL-ACCEPTANCE-20261220 lève uniquement la condition des16 références fonctionnelles. Leur génération officielle et leur enregistrement nominatif sont autorisés et effectués sans réécriture historique. Les anciens constats FAIL/HOLD ci-dessus restent historiques; l’amendement Journal et la revue finale corrigent le défaut I3. Les gates de CI/protection et la recette physique gardent leur portée propre.
