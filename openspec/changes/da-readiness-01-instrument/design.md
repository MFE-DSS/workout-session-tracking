# Design proposé — une localisation, une lecture, une piste de preuves

## Brainstorming / Options / Risques / Choix retenu

Le mandat fixe un instrument exploratoire sans récupération ni nouvelle anatomie. Quatre cartes statiques ne relient pas une zone à ses faits. Ajouter des hitboxes aux tracés LOCKED ou un moteur3D changerait l’autorité et le runtime. Proposition retenue : **une fenêtre BodyMap existante pilotée par un index tactile des zones**, dans le même instrument. La mémoire se déplie par exercice puis série. Aucune nouvelle variante artistique.

Adaptateur proposé : AuthSession existant, GET négocié dédié et ressource mémoire. Aucun cache SQLite ni dépendance nouvelle. Le décodeur V3 commun ne prend pas tous les mots-clés du schéma SCI (`uniqueItems`, UUID, `$comment`) : il reste intact. Un décodeur structurel neuf et borné suit le contrat attesté ; il ne calcule aucune politique scientifique.

## Observed in current canonical source

- `BodyMapView` reçoit preset/width/height, est une image accessible et ne propose pas de hit-testing. Ses11caméras, ses tracés et la localisation `system` sont LOCKED.
- Le GET exige from/until et son en-tête SCI. Le transport commun ne porte pas cet en-tête ; les features MISSION/Library ont déjà leurs adaptateurs dédiés.
- AuthSession vérifie la génération avant/après réponse. Les lecteurs mémoire existants invalident par révision et séquence.
- Le DTO fournit15zones SCI,11targets BodyMap,3not_represented ; posterior est une union de clés hamstrings/glutes sans somme de crédits.
- Les dates `bodymap_projection.targets[*].last_qualified_observation` restent null dans le producteur actuel. Aucun maximum des dates de séries ne les remplace. Les dates qualifiées éventuelles des composantes restent dans leurs propres détails.
- QA :5/1faits inspectables chez les deux propriétaires, états PARTIAL ; plusieurs quantités de zone restent UNKNOWN. Une collection de faits ne certifie pas un total sur la fenêtre.
- MISSION garde preparing/why localement : la démonter perdrait la préparation. Progress garde ses lecteurs propres et reste hors édition.

## Proposed architecture

`createMuscleObservedLoadTransport(API_URL, fetch)` émet uniquement le GET fixe avec en-tête SCI, bearer, cookies omis et timeout10s. `MuscleObservedLoadClient(auth, transport, reader)` confirme `/auth/me`, puis propriétaire, fenêtre, structure fermée et cohérence de réponse. Aucun chemin de profil ou politique fourni par l’UI.

`MuscleObservedLoadResource` garde une lecture mémoire pour une seule identité/backend, sa fenêtre, read_id/as_of/result_digest et une séquence. Réponses tardives d’un ancien compte, backend, choix de période ou hôte fermé : ignorées. Le seul renouvellement d’authentification est celui d’AuthSession ; aucune commande n’est rejouée.

`MuscleWorkHost` possède sélection, chargement, fenêtre proposée7/14/28jours (14par défaut), rafraîchissement explicite, focus et profondeur. La demande fige `[from,until)` UTC avant transport. L’heure civile appareil propose uniquement la fenêtre de consultation ; elle ne qualifie aucun événement. Une borne future422 reste un refus, sans correction silencieuse ni modification TIME-01. as_of serveur date la capture reçue.

`muscleWorkPresentation` produit libellés, index et regroupements, sans recalcul de crédits ni quantités. Les faits sont uniques par `(session_id,session_exercise_id,set_log_id)`. Les contributeurs sont filtrés par composantes/qualification temporelle ; une appartenance incertaine reste distincte, OUTSIDE_WINDOW ne devient pas un contributeur certain.

`MuscleWorkInstrument` réunit FrameC, RecessedWindow, NumericReadout, un seul BodyMap, l’index, le relevé et ses preuves. Un exercice ouvre les occurrences/séries reçues ; une série ouvre clé effective, valeur typée, provenance et révision. Aucun second journal n’est appelé pour compléter une preuve manquante.

## Continuity and interaction

Un accès « Travail documenté » dans les deux rendus MISSION, y compris ses orientations non historiques, ouvre la lecture indépendamment de Démarrer/Reprendre/Vérifier. L’indisponibilité du lecteur n’empêche jamais la navigation MISSION.

ConnectedApp garde l’autorité du parcours. MISSION reste montée, masquée aux interactions et à l’accessibilité pendant l’exploration. L’hôte est un frère dans Aujourd’hui : aucun nouvel onglet D4 ni route globale. Retour Android : fait → exercice → lecture → MISSION, sans START/SET/FINISH, restauration ou nouvelle ancre. L’hôte suit le focus existant sans polling ; changer de compte ferme et vide la lecture avant le nouveau propriétaire.

## Scientific and visual invariants

Le statut global OBSERVED/PARTIAL/UNKNOWN/EMPTY, la borne EXACT/MINIMUM d’une quantité et la qualité de sa date sont trois axes distincts. Null reste inconnu. Zéro n’est présenté que s’il est fourni et certifié. EMPTY ne se déduit pas d’un échec ou d’un filtre local vide.

Les dimensions anterior_delts/adductors/hip_flexors sont dans « Autres dimensions » avec leurs preuves, sans nouvelle caméra. Pour posterior, quantité fournie par le serveur et crédit agrégé absent ; une même clé n’apparaît pas deux fois. PRIMARY/SECONDARY/MINOR = conventions1/0,5/0, sans activation ni conseil.

Le G1 BodyMap/lecture/source reste acquis. Aucun tracé, caméra, token ou baseline LOCKED changé. Le mannequin blanc de l’image d’intention jointe ne devient pas un nouveau master. Aucun rail, heatmap, énergie, fatigue ou récupération.

## Risks / Trade-offs

Sélection via index adjacent, pas par hitboxes anatomiques nouvelles. Mémoire non durable : après kill, relire le serveur. Les cas QA réels PARTIAL/UNKNOWN/EMPTY ne prouvent pas OBSERVED/EXACT/MINIMUM ; ces contre-exemples seront contractuels et explicitement étiquetés, jamais présentés comme des réponses réelles QA.

## Platform and proof

Expo58.0.17/RN0.88.0 existants, code partagé ; aucun ajout @expo/ui ou autre module. Contrôles AUREN existants. iOS reste typechecké, sans recette iOS nouvelle revendiquée.

ADB trouvé dans le SDK du banc, mais aucun appareil connecté au préflight. Après GO, réutiliser le client Android local distinct `dev.auren.da09.review` (référence historique à revérifier). L’APK QA signé et son update restent intacts. Si la preuve ne peut être obtenue sans nouveau binaire, NATIVE_PROOF HOLD et demande précise ; ni navigateur ni Expo Go ne certifient ConnectedApp.

## Gates

Préparation → GO natif → RED/GREEN/reconstruction → preuves360/480dp/grande fonte → pixels explicites → contrôles/revue/commit/PR/CI exacte → GOV-MERGE-01/closeout. Aucun commit UI avant pixels, aucune OTA implicite.
