# BUILD_SCOPE consolidé R2 — Carnet de séance

**DESIGN_DIRECTION_ACCEPTED_WITH_AMENDMENTS / R2_ADMITTED / BUILD_NOT_AUTHORIZED.** Une tranche cohérente, une PR future, aucun merge des branches CP4/V2 exigé. Base fraîche à revérifier au GO. Aucun fichier ci-dessous n'est modifié maintenant.

## Chemins produit exacts proposés

| Action | Chemin |
|---|---|
| CREATE | `clients/mobile/src/ui/experience/tokens.ts` |
| CREATE | `clients/mobile/src/ui/experience/Action.tsx` |
| CREATE | `clients/mobile/src/ui/experience/ExperienceScreen.tsx` |
| CREATE | `clients/mobile/src/ui/experience/ValuePair.tsx` |
| CREATE | `clients/mobile/src/ui/experience/ReceiptStatus.tsx` |
| CREATE | `clients/mobile/src/ui/experience/SessionOutline.tsx` |
| CREATE | `clients/mobile/src/ui/experience/FactRow.tsx` |
| CREATE | `clients/mobile/src/ui/TrainingExecutionScreen.tsx` |
| CREATE | `clients/mobile/src/ui/TrainingCompleteScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/library/LibraryScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/library/LibraryHost.tsx` |
| MODIFY | `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/contextual/ContextualInstrument.tsx` |
| MODIFY | `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/history/TrainingHistoryScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/history/SessionFactsScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/history/HistoricalFactsInstrument.tsx` |
| MODIFY | `clients/mobile/src/ui/mission/MissionCockpitScreen.tsx` |
| MODIFY | `clients/mobile/src/ui/mission/MissionCockpitFrame.tsx` |
| MODIFY | `clients/mobile/src/ui/mission/MissionActionHost.tsx` |
| MODIFY | `clients/mobile/src/routes/_layout.tsx` |
| MODIFY | `clients/mobile/ConnectedApp.tsx` |

## Tests exacts proposés

| Action | Chemin |
|---|---|
| CREATE | `clients/mobile/src/ui/experience/tokens.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/Action.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/ExperienceScreen.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/ValuePair.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/ReceiptStatus.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/SessionOutline.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/FactRow.test.ts` |
| CREATE | `clients/mobile/src/ui/TrainingExecutionScreen.test.ts` |
| CREATE | `clients/mobile/src/ui/TrainingCompleteScreen.test.ts` |
| CREATE | `clients/mobile/src/ui/experience/journeyContinuity.test.ts` |
| MODIFY | `clients/mobile/src/ui/library/LibraryScreen.test.ts` |
| MODIFY | `clients/mobile/src/ui/library/LibraryHost.test.ts` |
| MODIFY | `clients/mobile/src/ui/contextual/ContextualInstrument.test.ts` |
| MODIFY | `clients/mobile/src/ui/plan/planV3History.test.ts` |
| MODIFY | `clients/mobile/src/ui/history/TrainingHistoryScreen.test.ts` |
| MODIFY | `clients/mobile/src/ui/history/SessionFactsScreen.test.ts` |
| MODIFY | `clients/mobile/src/ui/mission/MissionCockpitScreen.test.ts` |
| MODIFY | `clients/mobile/src/ui/mission/MissionActionHost.test.ts` |
| MODIFY | `clients/mobile/src/native/shellNav.test.ts` |
| MODIFY | `clients/mobile/src/sync/libraryConnectedApp.test.ts` |

## Banc visuel additif, sans changement de workflow

| Action | Chemin |
|---|---|
| CREATE | `clients/mobile/src/ui/contract/ExperienceJourneyFixture.tsx` |
| MODIFY | `clients/mobile/src/ui/contract/fixtures.ts` |
| MODIFY | `clients/mobile/src/ui/contract/ContractFixture.tsx` |

Les 14 nouvelles références Linux normales ci-dessous ne pourront être écrites qu'après jugement PO natif et rendu dans le Linux épinglé. Elles ne remplacent aucune V1 ni les16candidatsV2 existants.

- `clients/mobile/visual-contract/baselines/experience-programmes-resume-360.png`
- `clients/mobile/visual-contract/baselines/experience-programmes-resume-480.png`
- `clients/mobile/visual-contract/baselines/experience-entry-ready-360.png`
- `clients/mobile/visual-contract/baselines/experience-entry-ready-480.png`
- `clients/mobile/visual-contract/baselines/experience-entry-editing-360.png`
- `clients/mobile/visual-contract/baselines/experience-entry-editing-480.png`
- `clients/mobile/visual-contract/baselines/experience-entry-local-pending-360.png`
- `clients/mobile/visual-contract/baselines/experience-entry-ack-unread-360.png`
- `clients/mobile/visual-contract/baselines/experience-entry-readback-360.png`
- `clients/mobile/visual-contract/baselines/experience-entry-refused-360.png`
- `clients/mobile/visual-contract/baselines/experience-structure-360.png`
- `clients/mobile/visual-contract/baselines/experience-journal-360.png`
- `clients/mobile/visual-contract/baselines/experience-journal-480.png`
- `clients/mobile/visual-contract/baselines/experience-next-360.png`

### Témoins Linux rejetés, conservés comme archive et jamais promus

- experience-entry-editing-360-200 : NOT_ADMITTED_ARCHIVED
- experience-journal-480-200 : NOT_ADMITTED_ARCHIVED

Les observations natives1,786/2,143 sont des preuves séparées avec limites, pas des baselines Linux.

## Amendements documentaires applicables avant apply

- `docs/strategy/AUREN_VISUAL_CONTRACT.md` : seulement les exceptions nommées A1-A6, pas de suppression des règles de preuve.
- `docs/strategy/AUREN_VISUAL_BACKBONE.md` : seulement les exceptions nommées A1-A6, pas de suppression des règles de preuve.
- `docs/strategy/AUREN_UI_BLUEPRINT.md` : seulement les exceptions nommées A1-A6, pas de suppression des règles de preuve.
- `openspec/config.yaml` : seulement les exceptions nommées A1-A6, pas de suppression des règles de preuve.

Documentation de change : proposal.md, design.md, BUILD_SCOPE.md/json, SOURCE_PINS.json, AUTHORIZATION.json, MIGRATION.csv, ONTOLOGY_REFERENCE.csv, CONTRACT_RECONCILIATION.md, tasks.md, specs/mobile/training-experience/spec.md ; futur REVIEW.md, VERIFICATION.md, VISUAL_ACCEPTANCE.json et CLOSEOUT.md propres au scope. Une seule entrée de registre et le plan nominatif. Archive OpenSpec seulement après livraison autorisée.

## Contrats et limites de fichier

`ConnectedApp.tsx` : remplacer les imports de présentation Legacy ExecutionScreen/CompleteScreen par leurs adapters et projeter le libellé reçu de la MISSION RESUME confirmée vers LibraryHost ; aucune nouvelle requête, cache, action ou fonction de callbacks/auth/sync/orchestration. Les deux consumers Legacy gardent les mêmes props. `_layout.tsx` : apparence/labels et symboles natifs SF/Material via NativeTabs épinglé ; routes/retour inchangés. Aucun nouveau pack d'icônes, asset ou dépendance. Proposition iOS/Android : house/home, list.bullet.rectangle/list_alt, chart.xyaxis.line/show_chart, person.crop.circle/account_circle. Le type NativeTabsTriggerIconProps du module expo-router58.0.29 effectivement présent accepte sf+md ; typecheck et rendu natif restent requis.

`ContextualInstrument.tsx` : changer la composition après inventaire des handlers, sans réécrire les booléens d'autorité, les appels recordFact/eventTime, le contexte admissible ou les règles de récupération. `PlanV3ExecutionScreen.tsx` : composer le même état, autoriser uniquement l'orientation locale sans sélection de commande. Le reste des contextes MASS_KG déjà éditables prend la même ValuePair avec unité exacte ; la référence comparable reste limitée par contextTarget. Aucune assistance/non-masse non éditable ne devient éditable.

`PlanV3JournalScreen` : rendu/profondeur uniquement ; mêmes callbacks de correction et résolution, mêmes versions. `HistoricalFactsInstrument` : composition de faits reçus ; Legacy garde ses limites de contexte et de précision. Aucun volume ni score ajouté. `MissionActionHost`/cadre : props et callbacks inchangés ; ancien historique « déjà bien servi » ne devient pas une nouvelle explication scientifique autorisée.

Lecture seule : app/**, clients/mobile/src/api/**, domain/**, sync/**, storage/**, contextual/referenceModel.ts/referenceRead.ts/useContextRead.ts, tous les contrôleurs et ports, calibration, BodyMap, sources SCI, données, package/lock, workflow, runtime et baselines existantes. Les tests de domaine/contrôleur peuvent être exécutés en broad mais ne sont pas amendés pour faire passer un changement de présentation.

## Propriétaires et leases

Aucune lease produit prise pendant la conception. Le GO futur devra libérer/transférer explicitement LibraryScreen depuis CP4 et PlanV3ExecutionScreen/ContextualInstrument/Journal depuis V2/G1-A si encore détenus. Préserver les worktrees et leurs empreintes avant/après. Interdit : écraser une branche, cherry-pick du lifecycle/diagnostic ou dépendance à un chemin hors canonique. Toute collision non résolue bloque apply, pas le dossier design.


## Interfaces de présentation proposées, figées pour la revue

`Field = 'load' | 'reps'`. Ce type est local à la saisie, pas un nouveau type de domaine.

- `ValuePair({values:Readonly<Record<Field,string>>, unitLabel:string, editable:boolean, editing:Field|null, errors:Partial<Record<Field,string>>, onEdit:(field:Field)=>void, onChange:(field:Field,value:string)=>void, onCancel:()=>void})` : affiche les chaînes contrôlées. Parse/validation et payload restent à leur place existante, aucune autoconversion. Les refs de champs et le focus sont internes et testés sur IME, pas une nouvelle identité métier.
- `Action({kind:'primary'|'secondary'|'navigation'|'disclosure', label:string, disabled?:boolean, busy?:boolean, selected?:boolean, expanded?:boolean, onPress:()=>void, onPressIn?:()=>void, testID?:string})` : forme et annonce du rôle, pas d'autorisation calculée. Ref React supportée pour le retour de focus ; signature native compatible avec React19 épinglé à vérifier dans les tests.
- `ExperienceScreen({title:string, subtitle?:string, leading?:ReactNode, trailing?:ReactNode, children:ReactNode, footer?:ReactNode})` : safe area, contenu défilable, footer sans recouvrement ; ne crée ni route ni commande.
- `ReceiptStatus({code:string, label:string, detail?:string, announcement?:string})` : restitution d'une preuve déjà dérivée par le consumer. Aucun mapping commun ne promeut le synced Legacy à la relecture V3.
- `SessionOutline({title:string, rows:ReadonlyArray<{id:string,label:string,secondary:string,current:boolean,series:ReadonlyArray<{id:string,label:string,statusLabel:string}>}>, onReturn:()=>void})` : orientation seule ; aucune prop onSelect, onStart ou onRecord.
- `FactRow({seriesLabel:string, valueLabel:string|null, unitLabel:string|null, statusLabel:string, whenLabel?:string, selected?:boolean, sources?:ReactNode, onOpenSources?:()=>void, onCorrect?:()=>void})` : expressions déjà qualifiées par le consumer, null présenté comme inconnu, jamais converti en0. Correction absente si le callback existant n'est pas fourni.
- `TrainingExecutionScreen` reprend exactement les props `ExecutionScreen`/`ExecutionHandlers`, avec import type depuis le contrat existant ; `TrainingCompleteScreen` reprend `React.ComponentProps<typeof CompleteScreen>`. Aucun nouveau handler.

La planification d'intégration utilise ces signatures proposées ; toute modification matérielle de ces interfaces ou de l'allowlist après leur admission doit être enregistrée avant apply. Aucun DTO persistant ou API ne porte ces nouveaux noms.

Parité Legacy impérative : `Action.onPressIn` est transmis tel quel au Pressable, séparément de onPress. Il porte le onValidatePressIn existant ; ne pas le fusionner ni le déplacer. La capture G-VAL reste dans son propriétaire actuel, aucune nouvelle horloge ajoutée. Test dédié : un press-in appelle une fois le callback initial ; un press complet garde le callback onValidate avec le même setId et la même chronologie.

### Métadonnée de reprise - projection de présentation nominative

`LibraryHost` et `LibraryScreen` reçoivent une prop optionnelle `existingSessionPresentation:Readonly<{ownerId:number,sessionId:number,sessionProfile:'PLAN_V3'|'LEGACY',name:string|null}>|null`. `ConnectedApp` la projette exclusivement depuis la même `missionResource.state` confirmée RESUME qui produit existingSession, avec owner_id, primary_action.session_id, profil déjà dérivé et payload.session.name. Pas d'appel réseau, persistance, nouvelle permission ou autre calcul.

`LibraryHost` compare ownerId au propriétaire de ses ports, sessionId et sessionProfile à existingSession avant de transmettre le nom ; toute absence/divergence ou lecture non confirmée produit null. La commande conserve existingSession et son callback, jamais ce libellé comme cible. Aucune donnée d'un autre propriétaire n'est conservée dans un état de présentation. Bibliothèque inconnue/vide ne remplace pas cette preuve propriétaire. Tests LibraryHost/LibraryScreen/libraryConnectedApp : nom correct, autre propriétaire, autre session/profil, refresh non confirmé et absence du nom ; zéro nouveau START/GET provoqué par cette prop.

Le prototype illustre « Première séance », snapshot existant de la fixture synthétique3, pas un programme personnel inventé. En produit le nom doit venir du DTO MISSION confirmé ; son absence impose le repli Séance#3. Les contrôleurs LibraryResource/Opening et API restent intacts ; LibraryHost n'est autorisé dans la proposition que pour ce passthrough défensif.

## Révision consolidée R2 — application des amendements PO A–E

22chemins produit,20tests,3chemins de banc,16références futures : allowlist inchangée. Aucun de ces fichiers produit n’a été créé ou modifié. Les amendements A1–A6 sont acceptés comme base, non appliqués au canonique. La famille charbon/objet clair/bleu pâle reste la direction acceptée, sans devenir une palette éternelle.

## A — Trois notions temporelles indépendantes

1. **Repos prescrit** : `prescription.dose.rest_seconds` (90s dans cette source) ou transition existante. C'est une consigne, pas une durée accomplie.
2. **Durée observée** : aucun champ admissible ne l'atteste dans cette fixture. Afficher non disponible ; ne pas soustraire deux horodatages pour fabriquer une durée de repos physique. La valeur manquante ne devient ni0ni90.
3. **Permission de continuer** : seul le résultat existant de `workPermissionV3(state, serverNowMs)` et les gardes du contrôleur décident. Ne pas utiliser un timer de présentation, le retour d'ACK, le style d'un bouton ou la fin d'un nombre affiché comme autorisation.

`remaining_ms` peut être restitué dans le futur produit quand il vient de l'autorité existante et reste temporellement qualifié ; il ne devient pas une durée observée. Temps non fini ou transition/horodatage manquant conserve `OBSERVATION_ONLY/REST_TIME_UNKNOWN` selon le domaine. Une échéance atteinte ne contourne ni CURRENT, ni WAIT_SYNC, SETUP, les révisions ou l'identité. Les chemins Legacy gardent leurs autorités propres.

Le prototype R2 n'exécute aucun compte à rebours :90s est explicitement prescrit, durée observée absente, permission non établie. Aucun accès à TIME-01 n'est simulé. Les libellés de saisie actuelle et de consignation d'une réalisation passée restent distincts, selon la permission déjà offerte ; enregistrer un fait passé ne confère pas le droit de faire la série suivante.

## B — Intention, lecture et preuve ne sont pas interchangeables

| Intention utilisateur | Port produit existant à préserver | Résultat non déductible du toucher |
|---|---|---|
| Vérifier un départ UNKNOWN | `onVerify` → `LibraryOpeningController.verify()` | aucune création/réussite supposée ; adoption propriétaire explicite après readback seulement |
| Vérifier la séance propriétaire | même garde d'ouverture/hydratation existante, sans nouvelle cible | une lecture indisponible ne devient pas séance connue |
| Réessayer la bibliothèque | `onRefresh` du Host inchangé : hydrate existant puis resource.refresh | ni liste vide ni catalogue confirmé sans lecture valide |
| Vérifier une livraison SET | récupération/sync existante puis relecture | aucun nouvel op_id, payload ou SET logique créé par ce geste |
| Relire un ACK | relecture courante existante et ses gardes | ACK seul ne devient jamais fait courant vérifié |

La sync existante peut, selon son contrat, retenter le **transport de la même opération persistée**. Distinguer nombre de requêtes HTTP et nombre de commandes logiques : un seul UUID et aucune double application. Ne pas ajouter de retry, ni imposer artificiellement zéro POST à toute récupération SET. La vérification du départ UNKNOWN ne crée pas un deuxième START.

Dans le prototype corrigé, les boutons Vérifier/Réessayer ne changent pas la qualification : ils enregistrent seulement une intention de démonstration en mémoire et affichent qu'aucune issue n'est fournie. Les contrôles externes de scénarios peuvent montrer un ACK ou un fait relu fictif ; ils sont séparés, explicitement nommés, sans réseau ni persistance et interdits dans le code produit. Revenir depuis UNKNOWN ne charge pas automatiquement la fixture « séance connue ». Le catalogue canonique reste un contre-exemple séparé, sans association artificielle au propriétaire3.

## C — Incréments internes, une seule admission et une seule livraison

I0→I5 constituent le découpage du même scope. Chaque incrément établit sa parité et ses tests ciblés, puis l'exécution continue sous le futur GO BUILD. Aucun micro-GO d'incrément, aucune PR de libellé ni publication partielle. Une même famille de présentation et un seul verdict de convergence sur le parcours.

Les checkpoints avant acceptation native sont des patches et empreintes privés, pas des commits UI anticipés. Un incrément local vert n'est ni JOURNEY_PRESENTATION_COHERENT, ni PHYSICAL_ACCEPTED. Avant tout commit UI, conserver l'exposition et le jugement pixels obligatoires ; CI/merge/closeout seulement selon les gates existantes. Tout changement hors allowlist ou d'autorité interrompt uniquement le delta concerné et demande son amendement précis.

## D — Jeu de faits et chronologie de conception

| Repère | Identité / contenu | Statut de preuve |
|---|---|---|
| F0 | Propriétaire3, séance3, exercice15, leg-extensions-assises ; nom de séance « Première séance » provenant du snapshot synthétique | source archivée ; aucune nouvelle lecture QA |
| F1 | **S1 = set_id29, set_index1**, première des2séries de ce mouvement ;17,5kg affichés×9répétitions, révision1, `2026-12-05T22:27:00.687751+00:00`, estimated=false | fait fourni par la fixture synthétique archivée ; pas nouvel événement |
| F-avant | Fait précédant S1 dans le même contexte | aucun fait antérieur qualifié fourni pour S1 ; cela ne prouve pas un historique global vide |
| F2 | **S2 = set_id30, set_index2**, observation absente/non confirmée dans la fixture | une autre série ; aucune valeur réalisée reprise depuis S1 |
| P0/P1 | Reconstitution de S1 avant F1 : prêt, puis saisie17,5/9 | brouillon de conception, pas état serveur actuel |
| P2/P3 | S1 pending puis ACK | scénarios de démonstration externes ; aucun reçu/commit SQLite observé dans le prototype |
| P4/P5 | S1 « Enregistrée et vérifiée », puis journal du même set29/révision1 | reconstitution de la lecture du fait F1 ; aucune relecture native nouvelle |
| P6 | S2 envisagée comme série suivante | ni réalisation, ni sélection de commande, ni permission déduite |

Le fait source S1/F1 n'est pas un « fait antérieur » utilisé pour préremplir S1. Dans cette démonstration il constitue l'issue archivée autour de laquelle on reconstitue la saisie. Il ne devient pas une réalisation de S2. Les mêmes17,5/9 sont conservés dans les images appariées ; une modification volontaire dans le prototype reste une variante fictive, pas une correction historique.

Le numéro affiché vient du set_index canonique (base1) ; set_id29 n'est pas un index et la position de tableau0 n'est pas une série0. Le prototype ne possède aucun op_id historique et n'en fabrique pas. Les champs « current » de la source JSON initiale décrivent sa fixture archivée, jamais le QA actuel.

Pour la future recette native après GO : allouer une fixture synthétique neuve par les services existants, consigner ses vrais IDs/UUID/révisions avant interruption puis relire le même fait. Les numéros29/30 ci-dessus restent des références de conception ; aucun SET historique29,44ou58 n'est rejoué. Aucune migration ou modification de donnée réelle.

## E — Recette prioritaire : la boucle principale sans aide orale

Le témoin prioritaire est une exécution complète : **retrouver/reprendre la bonne séance → identifier la série → saisir les valeurs fictives → expliquer le résultat → retrouver le même fait**. Structure, catalogue et suite sont des contre-exemples ou tâches secondaires ; leurs succès isolés ne compensent pas un échec de cette boucle.

Pour chaque étape, enregistrer réussite autonome, premier geste, temps, hésitations(>3s selon le protocole proposé), erreurs de cible/commande, retours inutiles et aide. Demander ensuite une reformulation de local/ACK/état relu sans enseigner ces mots pendant la tâche. Une aide orale empêche le PASS autonome de l'étape ; conserver le résultat et son motif. Intégrité technique et compréhension ont des verdicts séparés.

Mesurer aussi l'identité du fait retrouvé (propriétaire/séance/exercice/série/version), pas seulement une valeur numérique égale. Toute duplication logique ou fausse confirmation est bloquante. Les seuils qualitatifs déjà proposés restent des critères à admettre, pas des résultats. Le protocole ne prouve ni PMF ni récupération physiologique.

Toutes les observations humaines, natives et physiques restent UNKNOWN tant qu'elles ne sont pas exécutées avec les autorisations applicables. Le prototype et ses vérifications automatiques ne fournissent aucun PASS utilisateur. Aucun nouvel acte DATA ou pilote externe n'est déduit.

### Affectation exhaustive des chemins aux incréments


**I0 — Admission et preuves de parité initiales**


Tests : gouvernance/parité ou convergence selon plan.

**I1 — Fondation de présentation**

- `clients/mobile/src/ui/experience/tokens.ts`
- `clients/mobile/src/ui/experience/Action.tsx`
- `clients/mobile/src/ui/experience/ExperienceScreen.tsx`
- `clients/mobile/src/ui/experience/ValuePair.tsx`
- `clients/mobile/src/ui/experience/ReceiptStatus.tsx`
- `clients/mobile/src/ui/experience/SessionOutline.tsx`
- `clients/mobile/src/ui/experience/FactRow.tsx`
Tests : `clients/mobile/src/ui/experience/tokens.test.ts`, `clients/mobile/src/ui/experience/Action.test.ts`, `clients/mobile/src/ui/experience/ExperienceScreen.test.ts`, `clients/mobile/src/ui/experience/ValuePair.test.ts`, `clients/mobile/src/ui/experience/ReceiptStatus.test.ts`, `clients/mobile/src/ui/experience/SessionOutline.test.ts`, `clients/mobile/src/ui/experience/FactRow.test.ts`.

**I2 — Retrouver et reprendre**

- `clients/mobile/src/ui/library/LibraryScreen.tsx`
- `clients/mobile/src/ui/library/LibraryHost.tsx`
- `clients/mobile/src/ui/mission/MissionCockpitScreen.tsx`
- `clients/mobile/src/ui/mission/MissionCockpitFrame.tsx`
- `clients/mobile/src/ui/mission/MissionActionHost.tsx`
- `clients/mobile/src/routes/_layout.tsx`
- `clients/mobile/ConnectedApp.tsx`
Tests : `clients/mobile/src/ui/library/LibraryScreen.test.ts`, `clients/mobile/src/ui/library/LibraryHost.test.ts`, `clients/mobile/src/ui/mission/MissionCockpitScreen.test.ts`, `clients/mobile/src/ui/mission/MissionActionHost.test.ts`, `clients/mobile/src/native/shellNav.test.ts`, `clients/mobile/src/sync/libraryConnectedApp.test.ts`.

**I3 — Série et niveaux de preuve**

- `clients/mobile/src/ui/TrainingExecutionScreen.tsx`
- `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx`
- `clients/mobile/src/ui/contextual/ContextualInstrument.tsx`
Tests : `clients/mobile/src/ui/TrainingExecutionScreen.test.ts`, `clients/mobile/src/ui/contextual/ContextualInstrument.test.ts`.

**I4 — Même fait dans la mémoire et suite admissible**

- `clients/mobile/src/ui/TrainingCompleteScreen.tsx`
- `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx`
- `clients/mobile/src/ui/history/TrainingHistoryScreen.tsx`
- `clients/mobile/src/ui/history/SessionFactsScreen.tsx`
- `clients/mobile/src/ui/history/HistoricalFactsInstrument.tsx`
Tests : `clients/mobile/src/ui/TrainingCompleteScreen.test.ts`, `clients/mobile/src/ui/plan/planV3History.test.ts`, `clients/mobile/src/ui/history/TrainingHistoryScreen.test.ts`, `clients/mobile/src/ui/history/SessionFactsScreen.test.ts`, `clients/mobile/src/ui/experience/journeyContinuity.test.ts`.

**I5 — Convergence native et livraison unique**


Tests : gouvernance/parité ou convergence selon plan.

La table machine `BUILD_SCOPE.json` est appariée à cette répartition : chaque chemin produit/test y apparaît exactement une fois. Les contrôles broad des consumers existants restent en lecture seule et ne sont pas une extension d’édition.

La limite « pas de référence antérieure fournie pour S1 » ne supprime pas le contrat existant : pour une S2 réellement admise, S1 peut être son repère précédent si les identités, contexte, ordre et révisions passent les gardes déjà en vigueur. Cela ne copie jamais S1 comme réalisation de S2 et ne généralise pas contextTarget.

## Admission documentaire R2 enregistrée

Acte PO R2 ADMISSION du15décembre2026 : R2_ADMITTED / BUILD_NOT_AUTHORIZED. AmendementsA–E traités ; exceptionsA1–A6 acceptées consolidées sous gates existantes.22/20/3/16 et I0–I5 inchangés. Aucun changement de code, canonique visuel, données, commit ou merge. Prochaine décision : GO BUILD distinct.


## GO BUILD enregistré — 15 décembre 2026

L’acte CARNET-R2-GO-BUILD-20261215, réponse opérateur « GO » au texte exact proposé, autorise le build R2 et les huit transferts nominatifs. Les mentions BUILD_NOT_AUTHORIZED précédentes sont historiques. Allowlist inchangée. Pixels PENDING ; aucune publication autorisée.


## Amendement d’intégration proposé — NON APPLIQUÉ

Le broad des consumers ConnectedApp révèle37 échecs dans `clients/mobile/src/sync/connectedApp.test.ts` : ses doubles interceptent encore les imports `ExecutionScreen`/`CompleteScreen`, remplacés par les adapters nommément autorisés. Cinq autres suites ConnectedApp passent. Le fichier est hors des20 tests admis ; il reste inchangé.

Proposition minimale : ajouter ce seul fichier à l’allowlist de tests pour trois raccordements mock/requireActual vers TrainingExecutionScreen/TrainingCompleteScreen. Aucune assertion, fixture, source de données ou code produit supplémentaire. Le patch exact privé `build/CONNECTED_TEST_SCOPE_AMENDMENT.patch` est préparé ; il n’a pas été appliqué ou exécuté. Aucune promesse GREEN du patch non exécuté. L’allowlist JSON et ses compteurs restent inchangés jusqu’à acte PO.


## Amendement test enregistré — 15 décembre 2026

L’acte opérateur TEST_SCOPE_EXTENSION_AUTHORIZED autorise le seul `clients/mobile/src/sync/connectedApp.test.ts`, selon le patch exact SHA256 `0adfc86fed44548ee2be81ae0e47b92efad0ab9413025d58e6c772d01a850752`. Trois raccordements de mocks/requireActual, aucune assertion, fixture ou source produit modifiée. Allowlist actuelle22 produit/21 tests/3 banc/16 références conditionnelles ; l’ancien20 décrit l’admission historique. Empreinte de scope amendé `069195f56bcb14d4c05a769a2c8914afaeaeb6932dc3043d06e4640e604c36d8`. INTEGRATION_HOLD jusqu’au résultat réel des tests ; aucun commit UI/merge/release/physique admis.


## DM-01 - GO BUILD enregistré et vérifications

Acte `CARNET-DM01-GO-BUILD-FINAL-20261215` :4produits/5tests,0banc. Deux extensions de test compositionContinuity et planV3RecordTime admises. Allowlist parent22/23/3/16conditionnelles. Résultats et limites dans `direct-manipulation/BUILD_RECEIPT.md`. Pixels PENDING ; aucun UI commit, baseline ou release ; Important notice distinct toujours OPEN.


## Notice - clôture technique locale16décembre2026

GO exact5cada appliqué aux deux chemins existants, aucun élargissement. Important corrigé et revu ;398tests/43suites etTypeScript PASS. Carnet R2/DM01 reste AX_HOLD etINTEGRATION_HOLD, sans commit ni référence anticipée. Reçu unique : `direct-manipulation/NOTICE_CLOSURE_20261216.md`. Les mentions OPEN antérieures sont historiques.


## I5 — amendement PO du16décembre2026, avant code

Acte `CARNET-I5-VISUAL-BENCH-GO-BUILD-20261216` : unique nouveau chemin autorisé `clients/mobile/visual-contract/visual.spec.ts`. Les22produits et troisbancs ne changent pas ;24tests incluant les précédents amendements. Aucune modification de workflow.

Les16références conditionnelles ci-dessus sont un relevé historique : la répartition courante admise est14références Linux normales conditionnelles, plus deux dossiers natifs de grande fonte séparés. Les deux chemins PNG -200 sont REJECTED/NOT_ADMITTED_ARCHIVED, jamaispromus. Sources48=792add3...,DM9=94503ff... inchangées au démarrage.

Le nouveau test doit refuser : consumer manquant/inattendu, Editing non préparé, absence de référence acceptée, métadonnées non admises, PNG absent/divergent, et toute tentative de promotion des deux faux200. La validation du manifeste ne certifie que sa cohérence ; l'acte PO reste une autorité humaine extérieure au test. Les contrôles négatifs synthétiques n'accordent aucune acceptation.

Aucune nouvelle baseline officielle, commit UI ou CI candidate avant ses gates. Tous les77tests V1 et leurs baselines restent byte-identiques. Fontaine native réelle1,786/2,143 : observations séparées, ni160/200 exacts, ni preuve Linux ou physique. La grande fonte native, l'accessibilité et le parcours sans assistance demeurent requis avec leurs UNKNOWN.

Options/risques/choix : comparer14IDs nominatifs avec racine contract-experience-candidate ; préparer Editing par valeurs17,5/9, focuscharge et unité. Vérifier les métadonnées d'acceptation du manifeste existant + digest et dimensions PNG. Pas de nouvel éditeur ou mécanisme d'autorité, aucune fausse échelle CSS.


## Admission visuelle I5 — acte PO du16décembre2026

Les14rendus Linux normaux sont ACCEPT_SCOPED sur source48=792add3 etsource49=9b5f563. Aucun changementUI demandé. Lesdeux200 restent rejetés ; native2,143PARTIAL,physique/lecteurs/compréhensionUNKNOWN. LePO autorise uniquement tests/test_visual_contract_governance.py comme nouveau code et letransfert nominatif devisual.spec.ts entre V2etR2. Les deux registres etleursintersections ont été vérifiés ; V2f2b46... préservé, autreschemins inchangés.

Options/risques/choix : liste fermée de14IDs CARNET-R2 etunion avec76fixtures historiques, seulement lorsqu'unlot complet porte des métadonnées d'admission cohérentes. Aucun wildcard ou remplacement de familleV1 ; aucune création/déduction d'actePO. TDDpositifs/négatifs avant inscriptiondesPNG. Les14références etlemanifeste/contratvisuel sont enregistrés après regenerationdansleLinuxépinglé etparité avecles14SHAacceptés. Puis revue/CIexacte/GOV-MERGE-01 sousgatesexistantes. PasdeGOrelease/OPS/DATA.

## Amendement de test REL-03 — 16 décembre 2026

Acte CARNET-R2-REL03-TEST-SCOPE-GO-20261216 : seul ajout `tests/test_qa_delivery_pipeline.py`, patch SHA-256 `976f708011c2e9e82c20235f740ef61a406e65a6759dc8fc175dce4df3ce210d`. Une assertion stricte conserve sa comparaison exacte et attend désormais le SHA backend déjà admis dans le manifeste canonique. Aucune autre assertion, fixture, autorité ou source produit modifiée. Scope courant :22produit,26tests,3banc,14références admises ; les2Linux200 restent rejetés. Rouge CI49814563660 conservé, aucune relance automatique ; nouvelle CI exigée sur le HEAD corrigé.
