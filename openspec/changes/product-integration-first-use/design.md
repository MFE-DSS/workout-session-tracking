# AUREN — Product Integration Reset : décision de livraison

19 décembre 2026 · Préparation exécutable · BUILD non autorisé

## Décision proposée

Livrer d’abord **un premier usage connecté jusqu’au même fait relu**, sur les autorités déjà admises. L1 forme une seule livraison : Aujourd’hui → profil/préparation → proposition ou insuffisance → séance → Journal. Les incréments internes ne deviennent ni cinq PR de libellés, ni cinq demandes de GO.

Le produit actuellement installé n’est pas encore PRODUCT_ACCEPTED. Les deux incompréhensions physiques restent FAIL : le titre « Première séance » a été pris pour une commande et « Travail documenté » n’explique pas sa valeur. L’ouverture de l’application est positive; le premier parcours complet demeure UNKNOWN. Aucun défaut de handler n’a été démontré par le tap sur le titre.

**Décision unique pour commencer : `PRODUCT-INTEGRATION-FIRST-USE-GO-BUILD-20261219`**, sur le scope et le plan joints. Le présent dossier ne l’enregistre pas à la place du PO. Il contient déjà les limites visuelles, le raccordement du banc et le transfert nominatif nécessaire, pour éviter une succession d’amendements prévisibles.

## Ce qui existe réellement

Canonique distant revérifié : `81450c0007b2fa3d8e3b75e31e726785f71953cd`. Le checkout de lecture est propre. L’audit du 19 décembre a été repris intégralement : PDF 11 pages, rapport éditable, matrice des 20 familles; ses 50 empreintes de sources correspondent toujours. Le rapport du 17 décembre reste une preuve documentaire antérieure, pas une nouvelle campagne native.

iPhone personnel : iPhone 15 Plus, iOS 27.2.1; bundle `dev.auren.plan.v3.controlled`, version 0.0.1/build 1. Installation en place vérifiée, application ouverte par l’opérateur après confiance au développeur. Manifeste signé `7804413417aa2fcc778bb61749b0f2728c4c06e3c7cf358808f78436bfe6b647`. Backend embarqué `https://qa.spignos.com`; OTA iOS désactivée; provisioning jusqu’au 26 décembre à 11:05 UTC. Ce binaire ne pourra pas démontrer du futur code L1 sans nouveau paquet et autorisation d’installation distincte.

Préservation : les 13 fichiers applicatifs admis ont été retrouvés byte-identiques après installation; les deux autres applications AUREN sont restées inchangées selon le reçu. Ces contrôles ne sont pas un test d’exécution du nouveau parcours. La présence d’un compte et d’un journal V3 COMPLETE explique que « premier usage humain » et « compte vierge » ne sont pas synonymes; elle ne prouve pas à elle seule une cause du défaut d’interface.

BENCH_READY n’est pas acquis pour la boucle métier physique. Aucune commande START/SET/FINISH ni nouvelle donnée personnelle n’a été envoyée dans cette préparation. Les anciens incidents 121,353 s, stale_identity, séries 44/58 UNKNOWN, AX après remount, SIGSEGV Expo Reload et réserves Sonar ne sont pas effacés.

Disque frais : 18.11 Gio libres à la génération. Le seuil de 20 Gio n’est pas atteint pour les opérations qui l’exigent. Aucun nettoyage réalisé. Cela n’empêche pas le dossier ni ne vaut permission de démarrer un banc lourd.

## Architecture réelle et cible

Entrypoint `index.ts` : avec `EXPO_PUBLIC_API_URL`, ConnectedApp; sinon App de laboratoire. L’onboarding riche App/OnboardingFlow est une démonstration locale, pas le profil connecté installé. Copier sa présentation ne raccorderait pas ses données au moteur.

Chaîne cible L1 :

1. AuthSession vérifie le compte → journal possédé attaché → MISSION relue.
2. Commande de navigation déjà admise → résumé de préparation connecté, distinct de la séance ouverte.
3. Blueprint V3 pour les déclarations scientifiques, préférences V1 pour leurs déclarations propres, BODY pour ses mesures et consentements. Un point d’entrée de présentation; aucune fusion de stores.
4. Capture et évaluation serveur V3 avec pins et génération → proposition, manque ou refus. L’interface ne décide jamais de l’admissibilité.
5. START explicite autorisé → consumer de séance déjà livré → SET explicite → reçu → relecture → même identité dans le Journal.

Un profil peut être incomplet tout en autorisant une action existante; une préférence peut être enregistrée sans rendre une proposition courante. Une séance terminée reste un objet historique, pas un écran de préparation à réinitialiser.

### Déduplication de présentation

Conserver App/OnboardingFlow comme laboratoire clairement isolé : ne pas le brancher à la production, ne pas le supprimer pendant L1. Le produit connecté reçoit un seul point de préparation depuis Aujourd’hui et Profil. Le retour après préférences rejoint l’origine sans rejouer une intention. La séance ouverte et le Journal gardent leurs consumers canoniques actuels.

Le résumé de préparation est ajouté dans AccountPages, fichier existant. Il consomme une projection possédée transmise par ConnectedApp; pas de lecture serveur au render, pas de nouveau hook de sauvegarde au montage. Il ne force pas PlanV3Host à abandonner sa sélection canonique exécution/préparation. Si une séance existe, son action de reprise emprunte le callback actuel, avec les mêmes gardes.

### Autorités du profil à ne pas confondre

Blueprint V3 accepte huit noms déclaratifs : objective, population_scope, sessions_per_week, session_budgets_minutes, limitations, experience, declared_priorities, excluded_exercise_ids. Le lot met en premier les données effectivement nécessaires au périmètre actuel; il ne promet pas un effet démontré de tous les champs sur l’allocation.

Le périmètre SCI actuel est adulte non clinique, hypertrophie, deux séances/semaine, limitations explicitement compatibles et sept réalisations courantes qualifiées. Le temps peut rester incertain avec acquittement explicite. Aucun réglage initial n’est fabriqué à partir de la seule disponibilité d’un appareil.

Les préférences V1 et leur plage 1–7 ne constituent pas une extension de l’admission SCI V3 à sept séances. Leur modification peut invalider des sources : relire l’autorité actuelle avant d’afficher un droit. Le champ poids/taille du laboratoire n’est pas le ledger BODY. Aucune alimentation BODY → capture Blueprint V3 n’est établie dans les services canoniques lus. Collecter ces mesures comme si elles personnalisaient déjà V3 serait trompeur.

## Matrice des vingt familles

Les chaînes complètes avec fichiers sont dans 03_MATRICE_ET_PINS.json. « Testé » ci-dessous signifie preuve technique documentaire existante, pas un test réexécuté ni une recette iPhone. Les états sont plusieurs axes : admission scientifique, intégration et compréhension ne sont pas une progression automatique.

### C01 — Compte, connexion et préférences

Besoin : Entrer dans son propre journal et déclarer un contexte utile.

Écran : Profil / AccountSettingsScreen; Login/Signup → contrôleur : ConnectedApp → AuthSession, TrainingPreferencesClient → API : Routes auth existantes; GET/PUT /api/mobile/v1/me/training-preferences/declarations

Autorité : Compte authentifié côté serveur; journal lié au propriétaire; déclarations V1 révisionnées. Moteur : app/services/training_preferences.py.

Résultat : Connexion, préférences confirmées ou incertaines. État : RACCORDÉ_TESTÉ_TECHNIQUEMENT. iPhone : Ouverture du compte existant seulement; tunnel neuf UNKNOWN.

Sources : `clients/mobile/ConnectedApp.tsx`; `clients/mobile/src/api/trainingPreferences.ts`; `app/services/training_preferences.py`.

### C02 — Blueprint de premier usage

Besoin : Fournir les informations qui améliorent réellement le premier plan.

Écran : PlanV3FirstUseScreen; App/OnboardingFlow dans le laboratoire seulement → contrôleur : FirstUseV3Controller → BlueprintV3Client → API : GET/PUT /api/mobile/v3/me/blueprint/declarations; POST /me/blueprint/snapshots

Autorité : Événements Blueprint possédés, source_revision, capture serveur; profil laboratoire non autoritaire. Moteur : app/services/plan_v3/snapshots.py.

Résultat : Déclarations et captures; insuffisance ou préparation. État : RACCORDÉ_TESTÉ_PÉRIMÈTRE_LIMITÉ. iPhone : Premier usage vierge UNKNOWN; attente d’un profil guidé non satisfaite.

Sources : `clients/mobile/App.tsx`; `clients/mobile/src/ui/OnboardingFlow.tsx`; `clients/mobile/src/ui/plan/PlanV3FirstUseScreen.tsx`; `clients/mobile/src/api/blueprintV3.ts`; `app/services/plan_v3/snapshots.py`.

### C03 — Calibrage et matériel

Besoin : Qualifier un réglage réellement observé avant de l’utiliser.

Écran : PlanV3FirstUseScreen → CalibrationEncounterInstrument → contrôleur : FirstUseV3Controller / rencontres V3 → API : API /api/mobile/v3, opérations de rencontre exposées par le client canonique; voir firstUseV3/calibration

Autorité : Rencontre, dispositif, observation et binding courant qualifié; disponibilité seule insuffisante. Moteur : app/services/plan_v3/calibration.py.

Résultat : Réglage observé et limites; aucune charge initiale fabriquée. État : RACCORDÉ_TESTÉ_PÉRIMÈTRE_LIMITÉ. iPhone : 7 contextes admis techniquement; rencontre physique UNKNOWN.

Sources : `clients/mobile/src/api/firstUseV3.ts`; `app/services/plan_v3/calibration.py`.

### C04 — Premier plan scientifique V3

Besoin : Obtenir une proposition admissible ou comprendre ce qui manque.

Écran : PlanV3FirstUseScreen → proposition → acquittement temporel → contrôleur : FirstUseV3Controller → FirstPlanV3Client / FirstSessionV3Client → API : POST /api/mobile/v3/me/first-plan/evaluations; time-acknowledgments; /me/first-session-requests

Autorité : Snapshot, pins SCI, évaluation, requête de départ idempotente et reçu; pas un brouillon Builder. Moteur : app/services/plan_v3/evaluations.py.

Résultat : Proposition, refus, données manquantes, droit de départ explicite. État : ADMIS_TESTÉ_LIMITÉ. iPhone : Parcours physique UNKNOWN; pas de personnalisation universelle démontrée.

Sources : `clients/mobile/src/ui/plan/PlanV3FirstUseScreen.tsx`; `clients/mobile/src/api/firstUseV3.ts`; `app/services/plan_v3/evaluations.py`; `openspec/specs/science/initial-plan-v3-producer/spec.md`.

### C05 — Aujourd’hui / MISSION

Besoin : Savoir reprendre, préparer ou vérifier sans créer une seconde séance.

Écran : MissionActionHost réellement inclus dans ConnectedApp → contrôleur : MissionActionResource → openMissionAction → API : GET /api/mobile/v1/mission-action?requested_path=...

Autorité : Lecture actuelle propriétaire/chemin; gardes auth, journal, outbox et génération. Moteur : app/routers/mobile_mission.py.

Résultat : Premier parcours, reprise ou vérification permise. État : RACCORDÉ_TESTÉ; COMPRÉHENSION_FAIL. iPhone : FAIL: titre « Première séance » pris pour un bouton; CTA Continuer non identifié.

Sources : `clients/mobile/src/ui/mission/MissionActionHost.tsx`; `clients/mobile/src/api/missionAction.ts`; `clients/mobile/src/api/missionActionResource.ts`; `app/routers/mobile_mission.py`.

### C06 — Programmes / reprise

Besoin : Distinguer programme, catalogue, séance ouverte et intention de départ.

Écran : Programmes → LibraryHost / LibraryScreen → contrôleur : LibraryClient; gardes START bibliothèque → API : GET /api/mobile/v1/me/library; items/{source_ref}; POST /me/library/start

Autorité : Publication/version sélectionnée, intention et reçu de départ; catalogue distinct du programme personnel. Moteur : app/routers/mobile_library.py.

Résultat : Sélection, détails, reprise; indisponible distinct de vide. État : RACCORDÉ_TESTÉ_TECHNIQUEMENT. iPhone : Physique UNKNOWN; CP4 isolé non mergé ne vaut pas produit installé.

Sources : `clients/mobile/src/api/library.ts`; `app/routers/mobile_library.py`.

### C07 — Composer un programme

Besoin : Organiser ses séances sans confondre valider, publier et démarrer.

Écran : Programmes → Mes brouillons → éditeur → contrôleur : ProgramBuilderClient et ports Builder → API : /api/mobile/v1/me/program-builder: exercises, programs, commands, operations

Autorité : Brouillon/version/CAS et publication Builder; pas la prescription V3. Moteur : app/services/mobile_program_builder.py.

Résultat : Programme personnel modifiable selon ses propres droits. État : RACCORDÉ_TESTÉ_TECHNIQUEMENT. iPhone : Modification d’un programme SCI V3 et recette physique UNKNOWN / non établies.

Sources : `clients/mobile/src/api/programBuilder.ts`; `app/services/mobile_program_builder.py`.

### C08 — Série active et manipulation directe

Besoin : Lire la consigne et saisir charge × répétitions en un objet.

Écran : TrainingExecutionScreen / PlanV3ExecutionScreen → ValuePair → contrôleur : Handlers Legacy/V3 existants, ContextualInstrument → API : Legacy /api/mobile/v1/sessions; V3 /api/mobile/v3, PUT SET via FirstSessionV3Client

Autorité : Owner/session/se/set, expected_set_revision, setting et unités canoniques. Moteur : Writers SET existants, non modifiés par le lot initial.

Résultat : Saisie directe, commande extérieure, local/ACK/relu distincts. État : ADMIS_TESTÉ; PHYSIQUE_UNKNOWN. iPhone : Installation Carnet prouvée; clavier et séance réelle nouveaux UNKNOWN.

Sources : `clients/mobile/src/ui/TrainingExecutionScreen.tsx`; `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx`; `clients/mobile/src/ui/experience/ValuePair.tsx`.

### C09 — Persistance, synchronisation et certitude

Besoin : Savoir si l’écriture est locale, reçue ou réellement relue.

Écran : Statuts Action / Journal / reprise → contrôleur : SyncEngine; FirstUseV3Controller; outbox → API : SET/receipt/readback existants; aucune nouvelle route

Autorité : SQLite propriétaire, op_id durable et révision serveur relue; ACK ne prouve pas l’état courant. Moteur : clients/mobile/src/storage/outbox.ts.

Résultat : Enregistré sur appareil, reçu, refusé, relu, UNKNOWN. État : RACCORDÉ_TESTÉ; RÉSERVES_HISTORIQUES. iPhone : 121,353 s / stale_identity non effacés; séries 44/58 UNKNOWN; nouvelle campagne physique UNKNOWN.

Sources : `clients/mobile/src/storage/outbox.ts`; `clients/mobile/src/api/firstUseV3.ts`; `clients/mobile/src/storage/planV3Journal.ts`.

### C10 — Historique et journal de faits

Besoin : Retrouver exactement ce qui a été fait, ses corrections et ses sources.

Écran : Progrès → séance → fait; Journal depuis Action → contrôleur : TrainingHistoryClient / Resource; PlanV3JournalScreen → API : GET /api/mobile/v1/me/training-history, sessions, exercises

Autorité : Faits exécutés, versions effectives et provenance temporelle; correction distincte. Moteur : app/services/training_history_reads.py.

Résultat : Même fait retrouvé; limites de comparaison visibles. État : RACCORDÉ_TESTÉ_TECHNIQUEMENT. iPhone : Lecture du même fait sur iPhone UNKNOWN.

Sources : `clients/mobile/src/api/trainingHistory.ts`; `app/services/training_history_reads.py`.

### C11 — Mesures corporelles

Besoin : Suivre une mesure datée plutôt qu’un poids sans provenance.

Écran : Profil / Progrès → mesures → contrôleur : BodyMeasurementsClient; BodyMeasurementsSurface → API : /api/mobile/v1/me/body: consent, measurements, corrections, versions, weight-history

Autorité : Ledger BODY et consentement propriétaire; pas une alimentation implicite du Blueprint V3. Moteur : app/services/body_measurement_reads.py / body_measurement_commands.py.

Résultat : Mesures manuelles et historique, sans inférence inventée. État : RACCORDÉ_TESTÉ; DATA_RÉELLE_NON_ADMISE. iPhone : Mesure physique et boucle BODY → V3 UNKNOWN / raccordement non établi.

Sources : `clients/mobile/src/api/bodyMeasurements.ts`; `app/services/body_measurement_commands.py`; `app/services/body_measurement_reads.py`.

### C12 — Nutrition manuelle

Besoin : Distinguer ce qui est déclaré de ce qui manque sur une journée.

Écran : Progrès → Nutrition manuelle → contrôleur : NutritionClient / surface et consentement → API : /api/mobile/v1/me/nutrition: capabilities, consent, days, targets, operations

Autorité : Journal nutrition manuel, versions et consentement; pas photo-repas ni causalité automatique. Moteur : app/routers/mobile_nutrition.py.

Résultat : Entrées et cibles manuelles autorisées. État : RACCORDÉ_TESTÉ; DATA_RÉELLE_NON_ADMISE. iPhone : Physique UNKNOWN; traitement IA et lien causal non servis.

Sources : `clients/mobile/src/api/nutrition.ts`; `app/routers/mobile_nutrition.py`.

### C13 — Travail musculaire documenté

Besoin : Explorer quels exercices et séries documentent une zone.

Écran : MuscleWorkHost → zone → exercice → fait → sources → contrôleur : MuscleObservedLoadClient / lecture bornée → API : GET /api/mobile/v1/me/muscle-observed-load, contrat muscle-observed-load/1.0.0

Autorité : Capture SQLite possédée, bundle effectif attesté, P07 et coefficients documentaires. Moteur : app/services/muscle_observed_load/projection.py.

Résultat : Quantités documentées et qualité; jamais énergie ou récupération. État : ADMIS_TESTÉ; COMPRÉHENSION_ENTRÉE_FAIL. iPhone : FAIL bénéfice/affordance « Travail documenté »; instrument lui-même UNKNOWN.

Sources : `clients/mobile/src/api/muscleObservedLoad.ts`; `clients/mobile/src/ui/muscleWork/MuscleWorkInstrument.tsx`; `app/services/muscle_observed_load/projection.py`.

### C14 — Feedback et surcharge progressive

Besoin : Savoir quoi conserver ou tenter à la série suivante.

Écran : Références Legacy partielles; cible RIR V3, pas une boucle feedback V3 complète → contrôleur : Legacy feedback / overload; consommateur V3 bout en bout non établi → API : Routes Legacy selon leurs contrats; API consommée par une adaptation V3: NON ÉTABLIE

Autorité : Faits Legacy et règles versionnées; cible RIR subjective distincte d’un RIR observé. Moteur : app/services/feedback.py; overload_engine.py; overload_explainer.py.

Résultat : Explication Legacy partielle; adaptation V3 non servie démontrée. État : CODÉ_LEGACY; RACCORDEMENT_V3_NON_ÉTABLI. iPhone : UNKNOWN; aucune preuve de décision d’adaptation iPhone.

Sources : `app/services/feedback.py`; `app/services/overload_engine.py`; `app/services/overload_explainer.py`; `clients/mobile/src/ui/contextual/referenceModel.ts`.

### C15 — Substitution et salle

Besoin : Changer de mouvement quand le matériel bloque, en conservant l’intention.

Écran : Action Legacy → Options → Remplacer → contrôleur : Handlers Legacy; résolution de contexte → API : POST substitution Legacy /api/mobile/v1/sessions; port V3 équivalent non établi

Autorité : Exercice exécuté, substitution et snapshots; position E1…E7 non universelle. Moteur : app/services/substitution.py.

Résultat : Remplacement Legacy admissible; pas de promesse universelle V3. État : RACCORDÉ_LEGACY; V3_NON_ÉTABLI. iPhone : UNKNOWN physique.

Sources : `clients/mobile/src/ui/TrainingExecutionScreen.tsx`; `app/services/substitution.py`.

### C16 — Body Intelligence, photos et priorités

Besoin : Comprendre quels aspects du physique évoluent et pourquoi.

Écran : Pas de cockpit natif complet identifié; BODY est un autre objet → contrôleur : Moteurs Legacy; consommateur connecté complet non établi → API : API du cockpit natif complet: NON ÉTABLIE; routes web historiques séparées

Autorité : Contrats, consentements et modèles historiques; aucune nouvelle donnée sensible admise. Moteur : app/services/body_intelligence.py; body_intelligence_inputs.py; radar.py.

Résultat : Pas de Body Blueprint interprété natif démontré. État : CODÉ_LEGACY / SPEC; NATIF_NON_ÉTABLI. iPhone : UNKNOWN; capacité non servie dans le parcours qualifié.

Sources : `app/services/body_intelligence.py`; `app/services/body_intelligence_inputs.py`; `app/services/radar.py`.

### C17 — Rapports et adaptation longitudinale

Besoin : Comprendre ce qui fonctionne puis changer la prochaine décision.

Écran : Historique connecté; rapport/coach V3 décisionnel non établi → contrôleur : TrainingHistoryClient; moteurs Legacy séparés; SCI-P08 proposé → API : Historique existant; endpoint d’une nouvelle adaptation V3 NON ADMIS

Autorité : Occurrences comparables et provenance nécessaires; le contexte de séance courant ne les remplace pas. Moteur : app/services/plan_adaptation.py; coach_report.py.

Résultat : Faits lisibles existants; décision longitudinale SCI nouvelle non servie. État : CODÉ_LEGACY; CONTRAT_P08_PROPOSÉ. iPhone : UNKNOWN; validation V3 et valeur décisionnelle manquantes.

Sources : `app/services/plan_adaptation.py`; `app/services/coach_report.py`; `clients/mobile/src/ui/contextual/referenceModel.ts`.

### C18 — Fiches, illustrations et assets

Besoin : Identifier un mouvement et son installation sans équivalence imaginaire.

Écran : BodyMap existant; atlas/illustrations générales partiels → contrôleur : Consumers BodyMap; machine atlas historique → API : API d’illustration native généralisée: NON ÉTABLIE

Autorité : Manifest/provenance d’assets et rôle musculaire admis; aucune activation physiologique. Moteur : BodyMapView; sources d’assets attestées.

Résultat : Anatomie utile dans la mémoire, couverture des exercices partielle. État : BODYMAP_RACCORDÉ; AUTRES_PARTIELS. iPhone : UNKNOWN sur iPhone; pas de preuve générale par présence de fichiers.

Sources : `clients/mobile/src/ui/bodymap/BodyMapView.tsx`; `design/auren/AUREN_VISUAL_ASSET_MANIFEST.md`; `docs/assets/asset-consumer-01/ASSET_MATRIX.md`.

### C19 — Récupération et intelligence générative

Besoin : Adapter sans confondre ressenti, estimation et mesure.

Écran : Pas d’indicateur personnel natif qualifié → contrôleur : Legacy readiness/recovery; aucune autorité nouvelle → API : Service natif qualifié d’énergie/récupération: NON ADMIS

Autorité : Sources historiques et contrats restrictifs; absence d’historique ≠ récupéré. Moteur : app/services/readiness.py; zone_recovery.py.

Résultat : Aucun score ajouté; aucune recommandation inventée. État : CODÉ_LEGACY / SPEC; NON_SERVI_ADMIS. iPhone : UNKNOWN; aucune validation scientifique de disponibilité.

Sources : `app/services/readiness.py`; `app/services/zone_recovery.py`; `docs/science/sci-readiness-01/ADMISSION.md`.

### C20 — Social, paiement et administration

Besoin : Servir les usages périphériques sans détourner le cœur bodybuilding.

Écran : Compte/export web; pas de parcours natif social/paiement core identifié → contrôleur : Web/historique; pas de chaîne native complète établie → API : Routes historiques séparées; chaîne mobile native core NON ÉTABLIE

Autorité : Compte/droits existants; aucun consentement, abonnement ou pilote externe créé. Moteur : Registre de migration; domaines web historiques.

Résultat : Ne pas afficher une disponibilité native déduite du registre. État : WEB_HISTORIQUE / BLOQUÉ / NON_ÉTABLI. iPhone : UNKNOWN; hors boucle essentielle du premier lot.

Sources : `openspec/specs/mobile/feature-migration-map/inventory.yaml`; `clients/mobile/ConnectedApp.tsx`.

## Backlog de cinq livraisons verticales

Les chemins L2–L5 servent à localiser le travail futur, pas à l’autoriser. Un maillon scientifique non admis demeure non servi. L1 peut avancer avec les contrats actuels; la construction de ses écrans ne dépend pas de la résolution d’une nouvelle politique longitudinale.

### L1 — Profil et premier usage réellement connectés

Résultat : Depuis Aujourd’hui, comprendre quoi préparer, relire les déclarations réellement connues, compléter le minimum admissible, voir proposition/refus/manque, puis accéder à la séance et retrouver le même fait.

Contrats : Blueprint V3, préférences V1, MISSION, FirstSession V3, SET/Journal existants.

Dépendances : Owner/auth et journal réconciliés; autorité SCI V3 déjà admise; fixture nominale qualifiée et fixture insuffisante distinctes. Ni CP4 ni Active Set V2 non mergés.

Nominal : Profil lu → déclaration explicite → relecture → évaluation actuelle → éventuel ACK temporel exact → START explicite une fois → SET explicite une fois → même fait relu.

Négatif : Owner/génération change pendant une lecture; permission absente; limitations hors périmètre; entrée manquante; bundle ou lecture indisponible.

UNKNOWN : Sauvegarde V1 ou V3 à vérifier, START inconnu, ACK non relu; vérifier la même opération, sans nouvelle commande automatique.

Tests : Composants réels; intégration connectedApp Legacy/V3; services canoniques Blueprint/calibrage/START/SET/readback; recette native avec même identité jusqu’au Journal.

iPhone : Paquet nouveau exact après son autorisation séparée; compte/fixture synthétiques admis; première tentative sans aide; aucune donnée réelle nouvelle.

Acceptation PO : Les six critères PRODUCT_ACCEPTED sur cette boucle et ce périmètre précis, sans prétendre à un profil scientifique complet.

Repères fichiers : `clients/mobile/ConnectedApp.tsx`; `clients/mobile/src/ui/mission/MissionActionHost.tsx`; `clients/mobile/src/ui/account/AccountPages.tsx`; `clients/mobile/src/ui/account/TrainingPreferencesScreen.tsx`; `clients/mobile/src/ui/plan/PlanV3FirstUseScreen.tsx`.

### L2 — Programme explicable, consultable et modifiable selon son autorité

Résultat : Savoir pourquoi ce programme est proposé, consulter ses séances et modifier un programme personnel avec les droits et versions exacts.

Contrats : Library version/source_ref, Builder draft/CAS/publication, FirstPlan V3 évaluation immuable.

Dépendances : L1 pour le point d’entrée; arbitrage de conversion/édition d’une prescription SCI avant de promettre qu’elle est modifiable. CP4 conservé comme preuve, pas dépendance implicite.

Nominal : Sélection → lecture versionnée → édition d’un brouillon personnel → publication explicite → départ de la version admise.

Négatif : CAS périmé, variante non admissible, programme publié non modifiable, bibliothèque indisponible distincte de vide.

UNKNOWN : Intention START existante inconnue → vérification, jamais deuxième START.

Tests : LibraryHost/Builder tests existants; parité publication-version-START; E2E sur fixture personnelle distincte de la proposition SCI.

iPhone : Identifier ce qui est programme, séance et sélection; modifier une valeur autorisée; relire la version exacte avant départ.

Acceptation PO : Compréhension sans aide et parité des versions; pas de faux « plan SCI modifié » par copie manuelle.

Repères fichiers : `clients/mobile/src/ui/library/LibraryScreen.tsx`; `clients/mobile/src/ui/library/LibraryHost.tsx`; `clients/mobile/src/api/library.ts`; `clients/mobile/src/api/programBuilder.ts`; `app/services/mobile_program_builder.py`.

### L3 — Séance exécutable et certitude réseau

Résultat : Saisir, enregistrer, interrompre et reprendre une série sans duplication; comprendre la différence entre local, reçu et relu.

Contrats : Legacy/V3 SET, op_id/UUID, révisions effectives, TIME-01, sync permissions.

Dépendances : Même entrée L1/L2; BENCH_READY pour les campagnes métier; diagnostic de latence/stale_identity là où il conditionne une preuve.

Nominal : Ready → édition → local pending → ACK → lecture actuelle; reprendre même série et Journal.

Négatif : Révision périmée, unité incompatible, propriétaire changé, refus serveur, composant remount sans perte du brouillon.

UNKNOWN : Interruption après commit local ou réseau ambigu: relire/reconcilier même op_id, jamais renvoyer pour fabriquer un PASS.

Tests : Legacy commitEdit puis enregistrement; taps valeur/unité; absence SET sur lecture seule; interruption et générations; durée admission/file/transaction/UI.

iPhone : Clavier réel, safe areas, font réellement mesurée, VoiceOver; une commande synthétique admise et son fait exact.

Acceptation PO : Aucune duplication; interprétation correcte des certitudes et commandes; réserves AX/latence explicitement disposées.

Repères fichiers : `clients/mobile/src/ui/TrainingExecutionScreen.tsx`; `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx`; `clients/mobile/src/ui/contextual/ContextualInstrument.tsx`; `clients/mobile/src/ui/experience/ValuePair.tsx`; `clients/mobile/src/api/firstUseV3.ts`; `clients/mobile/src/storage/planV3Journal.ts`.

### L4 — Mémoire et progression contextualisées

Résultat : Retrouver le fait et les données comparables, puis savoir si une comparaison est permise et ce qu’elle permet réellement de décider.

Contrats : TrainingHistory, muscle-observed-load/1.0.0, P07, SCI-P08 proposé.

Dépendances : Faits fermés/corrigés/non exclus et comparabilité contexte/setting/units; admission SCI-P08 avant inférence longitudinale nouvelle.

Nominal : Même fait → précédent admissible → contexte et différence descriptive; après clôture, comparer uniquement deux occurrences admissibles.

Négatif : Machine changée, setting non-masse, variante/substitution, correction, doublon, ancien mapping.

UNKNOWN : Historique vide, partiel ou non comparable reste tel; aucune amélioration, fatigue ou récupération supposée.

Tests : Sources et identités, corrections/exclusions, non-additivité P07, fenêtres temporelles, rôle principal/secondaire documentaire.

iPhone : Trouver la source exacte; expliquer ce qui est comparable et une limite sans assistance.

Acceptation PO : Valeur décisionnelle descriptive comprise, pas d’évolution scientifique non admise.

Repères fichiers : `clients/mobile/src/api/trainingHistory.ts`; `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx`; `clients/mobile/src/ui/contextual/referenceModel.ts`; `clients/mobile/src/ui/muscleWork/MuscleWorkInstrument.tsx`; `app/services/training_history_reads.py`.

### L5 — Feedback et adaptation scientifiquement admis

Résultat : Déclarer un retour utilisable et comprendre la décision suivante réellement justifiée par une règle admise, ou l’absence de décision.

Contrats : Règles SCI versionnées, feedback observé distinct du RIR cible, adaptation propriétaire/versionnée.

Dépendances : L3 faits fiables, L4 comparabilité et nouvelle admission scientifique de la boucle V3; effet des exclusions/limites explicite.

Nominal : Feedback réellement reçu → règle applicable → proposition expliquée → décision utilisateur explicite; version conservée.

Négatif : Signal contradictoire, RIR absent, contexte différent, version non admise ou réaction adverse.

UNKNOWN : Données insuffisantes → aucune adaptation fabriquée; explication de ce qui manque.

Tests : Oracle scientifique versionné; refus; provenance; aucune commande automatique; E2E du signal jusqu’à l’explication affichée.

iPhone : L’utilisateur distingue fait, ressenti et proposition; sait accepter/refuser uniquement les actions déjà admises.

Acceptation PO : Décision utile expliquée et scientifiquement autorisée; aucun score d’énergie ni récupération inventé.

Repères fichiers : `app/services/feedback.py`; `app/services/overload_engine.py`; `app/services/overload_explainer.py`; `app/services/plan_adaptation.py`; `app/services/plan_adaptation_store.py`; `clients/mobile/src/ui/contextual/referenceModel.ts`.

## Expérience transversale retenue

Carnet reste le langage commun : fond charbon, objet actif clair, action bleu pâle, valeurs directement manipulables. Réutiliser experience/tokens, Action, ExperienceScreen, ReceiptStatus, ValuePair, FactRow et les composants de calibrage existants. Aucun recoloring global, nouvel atlas ou décor anatomique ne remplace le raccordement produit.

Aujourd’hui montre l’objet et une action explicite : Préparer mon entraînement, Reprendre la séance ou Vérifier la demande, selon l’autorité reçue. Le titre n’est pas un bouton invisible. La mémoire musculaire est une navigation secondaire reconnaissable « Voir mes séries par muscle », avec sous-texte descriptif court si nécessaire. Cette entrée ouvre les quantités documentaires, jamais une disponibilité musculaire.

Le profil montre ce qui est lu, ce qui manque et où le modifier. Il sépare préférences déclarées, données de préparation et mesures BODY. Une mesure non consommée par V3 n’est pas sollicitée comme clé de personnalisation du programme. Une proposition conserve deux séances explicitement nommées; un fait de série 1 ne devient pas la série 2. La structure reste facultative.

Une commande opérationnelle dominante par état; les navigations ont un indicateur de destination et un rôle accessible. Les champs ont un libellé et une cible valeur/unité stable. Un état en lecture n’est pas un bouton désactivé de façade. Pending, ACK et relu diffèrent par libellé et structure, pas seulement par couleur. Aucun timer décoratif ne prouve une durée ou une permission de continuer.

Le fichier 04_PARCOURS_PROPOSE.html constitue le croquis de composition proposé pour ce lot, pas une capture native ni une preuve SCI. Les huit états qu’il organise seront rendus avec les vrais composants et les DTO canoniques lors du build. Les anciennes références visuelles sont conservées; les seize nouvelles références n’existeront officiellement qu’après jugement PO et génération dans le renderer épinglé.

### Migration des consumers

MISSION : remplacer la composition locale ambiguë, garder MissionActionResource et openMissionAction.
Profil/préparation : raccorder dans AccountPages/ConnectedApp, garder Blueprint et préférences distincts.
Calibrage/proposition : garder les rencontres, bindings, refus et handlers; recomposer l’entrée et la lecture progressive.
Carnet/DM-01 : conserver les consumers livrés et leurs handlers. La preuve du même fait jusqu’au Journal se fait sur ces consumers, sans leur réécriture.
CP4, G1-A et Active Set V2 isolés : conserver sources/tests/témoins; aucun import d’un worktree non mergé. Pas de suppression d’un consumer avant migration et disposition de tous ses appels.
Laboratoire : référence de design clairement identifiée, pas onboarding de secours du produit connecté.

## Risques et conditions d’arrêt

1. Fausse personnalisation : BODY, préférences et SCI V3 divergent; refus de les fusionner sans contrat.
2. Fausse modification du programme : Builder personnel et évaluation V3 sont des objets distincts; la conversion scientifique doit être admise avant L2 si nécessaire.
3. Montage d’un ancien compte pris pour un compte neuf : conserver la séance, les faits et les intentions; fixture neuve distincte.
4. Génération propriétaire ou source périmée : garder les tickets et contrôles après await; aucun résultat de A sous B.
5. Preuve visuelle trompeuse : banc réel, source exacte, admission explicite, ancien Linux200 rejeté; ni HTML ni Jest ne valent iPhone.
6. Contrat natif inaccessible : matériel/VoiceOver/IME réellement indisponibles restent UNKNOWN. Aucun remount spéculatif pour « corriger » AX.
7. Concurrence : un seul chemin partagé du banc nécessite un transfert nominatif proposé; aucun registre étranger édité sans autorité établie.

Les arrêts du contrat existant demeurent : changement hors allowlist, conflit SCI/temps/identité, faille sécurité, donnée/secret, contrôleur à modifier ou gate obligatoire rouge hors scope. Arrêter le delta en cause, consigner le motif exact; pas de cascade de modifications opportunistes.

## Acceptation et preuve utilisateur

Réutiliser les gates existantes. PRODUCT_ACCEPTED est la synthèse de six preuves : consumer connecté exact installé; autorité des données; boucle métier complète; refus/UNKNOWN; compréhension sans assistance; pixels et interactions natifs admis. Une CI verte ne suffit à aucune des trois dernières à elle seule.

Construction : RED/GREEN, TypeScript, parité, scope, OpenSpec, sécurité et revue. Intégration : CI protégée du véritable HEAD et gates UI avant commit. Produit : observation sans aide et décision PO sur la boucle physique. Publication : acte distinct, jamais déduit du merge. Ces noms organisent les preuves demandées; aucun workflow, seuil ou validateur permanent supplémentaire n’est créé.

Recette physique : première observation non guidée, puis assistance uniquement après avoir enregistré l’échec éventuel. Demander à l’opérateur de retrouver sa séance, comprendre la consigne, saisir les valeurs synthétiques admises, enregistrer une seule fois, interpréter l’état, retrouver le même fait et revenir. Mesurer premier geste, temps jusqu’à l’action, nombre de taps erronés, hésitations et explication verbale. Le succès autonome exige zéro aide sur le parcours; les durées sont des observations, pas un seuil scientifique inventé.

Les données de la proposition et des faits sont des scénarios distincts : fixture insuffisante sans binding; fixture positive issue d’inventory2 → évaluation → START → SET → FINISH et preuves correspondantes. Ne jamais présenter le passage de l’une à l’autre dans la maquette comme une admission réelle. Aucun compte QA réinitialisé ni calibration manquante fabriquée.

## Chemin minimal après décision

Une fois le GO BUILD enregistré, exécuter I0–I5 du plan joint sans micro-GO : réconciliation → profil connecté → préparation → continuité → banc/natif → revue et livraison. Les pixels restent une décision humaine obligatoire existante. Les opérations d’installation et de données hors mandat restent des décisions réellement distinctes.

En parallèle : préparer le contrat BODY → V3 et SCI-P08 sans les implémenter ni les utiliser comme source actuelle. Retenir la distinction prescription SCI / programme personnel dans L2. Aucune nouvelle optimisation CPU ou refonte artistique n’est ouverte.

À ce stade : dossier prêt pour GO BUILD; code inchangé; parcours utilisateur non accepté; PMF non démontré. Après le build, le résultat technique peut être intégrable tout en conservant PHYSICAL_PENDING. Le succès terminal recherché est le parcours personnel compréhensible, pas un nombre de tests ou de features.


## Précisions PO du GO BUILD L1 (19 décembre 2026)

Le wireframe 04 est fonctionnel uniquement. La composition et les pixels natifs restent à juger; aucun choix artistique historique n’est automatiquement reconduit. Réutiliser un composant existant est une décision d’implémentation dans l’allowlist, pas une acceptation esthétique. Les cinq surfaces locales restent les seules surfaces produit modifiables.

L1 est une première boucle connectée, pas la personnalisation générale. Montrer le périmètre deux séances/semaine et sept contextes lorsque pertinent. Préparer les dépendances de généralisation dans SPRINT_REPORT sans code ou admission SCI.

Le suivi terminal inclut l’identité du futur paquet iPhone, les preuves à produire et les actes de signature/installation/DATA réellement nécessaires; aucun build signé ni installation autorisé ici.
