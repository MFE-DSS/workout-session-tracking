# Sources → contrat → éléments → actions

Base de lecture :4abe0c1c25536b0557e6933d70488f4f2935821c. Les empreintes des sources sont dans `docs/design/da-readiness-01/native/SOURCE_PINS.json`. Ce document spécifie le futur raccordement ; il n’est pas une preuve native.

## Autorités

- Manifeste produit **et scientifique combiné** : `docs/strategy/AUREN_MANIFESTO_V1.md`, notamment9/20/24/25/27/28. Aucun autre manifeste scientifique séparé n’est inventé. North Star récupération ≠ admission d’un modèle.
- Admission descriptive : `docs/science/sci-readiness-01/ADMISSION.md` ; mapping `data/sci/readiness_bodymap_projection.v1.json` ; politique `data/sci/exposure_credit_policy.json`.
- Pixel : `AUREN_VISUAL_CONTRACT.md`, `AUREN_VISUAL_BACKBONE.md`, `AUREN_UI_ITERATION_PROTOCOL.md`, DA08 et références natives MISSION/Progress acceptées. L’autorité scientifique du Backbone ne permet pas d’inventer une jauge pour ce lecteur descriptif.
- G1 : `G1_ACCEPTANCE_20261125.json`, PNG/SVG existants dans docs/design/da-readiness-01. Géométries et huit empreintes d’origine à préserver.
- Producteur : `app/routers/mobile_muscle_observed_load.py`, `app/services/muscle_observed_load/{contracts,projection,provenance}.py`. Leur édition est exclue.

## API et identité

`GET /api/mobile/v1/me/muscle-observed-load?from=<UTC>&until=<UTC>&time_zone=UTC`

En-tête : `X-Auren-Muscle-Observed-Load-Contract: muscle-observed-load/1.0.0`. Bearer via AuthSession. Une requête est propriétaire : pas de paramètre owner_id, profil ou chemin. L’identité est confirmée par `/auth/me`, puis comparée à `owner_id` dans chaque réponse. La génération AuthSession, l’origine backend normalisée et la séquence de requête sont capturées avant lecture et revérifiées avant rendu.

Le transport commun `api/http.ts` reste intact ; suivre le patron versionné `api/missionAction.ts`. Le serveur ne renvoie pas d’en-tête SCI d’écho requis par ce contrat : ne pas recopier la vérification d’écho MISSION à l’aveugle. Vérifier contrat JSON, état et `Cache-Control: no-store`. Le délai couvre aussi l’acquisition/validation du corps, pas seulement les headers. Aucun retry métier automatique. Les credentials restent dans les ports existants, jamais dans les fixtures/captures/ZIP.

## Inventaire élément par élément

| Élément / interaction | Source exacte | Limite / comportement |
|---|---|---|
| Contexte PushA,7exercices/21séries prévues | `MissionAction.state=HISTORICAL_READY`, `payload.template`, `payload.scope` | Prescription distincte de l’ensemble des faits du propriétaire ; aucune somme réalisée. |
| Commande Travail documenté | Port neuf MISSION → ConnectedApp → hôte read-only | N’appelle aucun contrôleur START/SET/FINISH ; reste navigable en503. |
| Fenêtre affichée | Demande UTC figée + `window.from/until/time_zone` reçu | Demi-ouvert `[from,until)`. Un ancien résultat garde sa fenêtre, même pendant changement de période. |
| Capture et lecture précédente | `owner_id`, `read_id`, `as_of`, `consistency.result_digest` + origine/génération capturées | Capture serveur distincte d’une date de série. Pas de persistance SQLite nouvelle. |
| Une fenêtre anatomique | BodyMapView, `presetForZone`, BodyMap MIT, cameraFor | Géométrie et opacités identiques ; système de localisation sans intensité. Attribution conservée. |
| Index11zones sélectionnables | `bodymap_projection.targets[*].bodymap_zone`,11`ZONE_PRESETS` | Boutons48dp adjacents au BodyMap ; changer preset sans modifier les tracés/hitboxes. |
| Nom sélectionné | Label canonique du preset | Un seul titre porteur de la sélection ; le graphique peut être masqué aux AT si redondant, via wrapper consommateur. |
| Quantité documentaire | target.`window_result.documented_sets` | Null = inconnu ; jamais nombre de cartes reçues ni prescription. |
| EXACT/MINIMUM | target.`window_result.bound` | « N » ou « au moins N » seulement si fournis ; ne pas déduire la borne du statut global. |
| Crédit conventionnel | `window_result.resolved_credit`, `policy_id` et politique admise | Dans les détails avec sa nature documentaire. Aucun conseil ni total scalaire posterior. |
| Qualité / causes | `coverage.*`, `window_result.state/reasons`, `exclusions` | Libellé bref puis causes exactes en disclosure. Une cause ne remplace pas la quantité reçue. |
| Autres dimensions | `bodymap_projection.not_represented` + `zones` correspondantes | anterior_delts/adductors/hip_flexors accessibles sans caméra inventée. |
| Ischios/Fessiers | target posterior, `components`, `window_result` | Union effective fournie par le serveur ; pas de somme des crédits. Clé d’une série affichée une fois. |
| Exercices contributeurs | `facts[].resolution`, `prescribed_name/executed_name`, `contributions` | Identité canonique/nom conservés ; noms seuls ni positions E1…E7 ne servent pas de clé. |
| Séries inspectables | `facts[].key`, `kind/completed/set_index` | Distinctes de la prescription ; filtre de sélection ne qualifie pas l’ensemble de la fenêtre. |
| Valeurs de série | `setting.kind/value/unit`, `context.load_semantics/side/equipment_ref` | PER_IMPLEMENT reste par outil, MACHINE_DISPLAY_KG reste réglage affiché ; aucune masse totale. Legacy sans contexte reste explicitement non qualifié. |
| Date du fait | `completed_at`, `temporal.*` | estimated/adjusted/null restent distincts ; aucune réécriture ou conversion mono/wall. |
| Dernière observation qualifiée | target.`last_qualified_observation` ; détails de `zones[component].last_qualified_observation` | Null actuellement côté target ; aucune fabrication via max(completed_at). Composantes consultées séparément. |
| Sources et révision | `facts[].provenance`, `consistency.source_digests/runtime_profile_digest`, `catalogue_versions`, `mapping_version` | Provenance déclarée par le producteur, pas une nouvelle attestation scientifique produite par le téléphone. |
| Retour | Profondeur de l’hôte puis masquage/fermeture de la lecture | MISSION reste montée, préparation et contrôleurs existants intacts. |

## Mapping P07 lu, non recalculé

pecs→pecs ; lats→lats ; upper_back→upper_back ; lateral_delts→delt_lat ; rear_delts→delt_post ; biceps→biceps ; triceps→triceps ; quads→quads ; hamstrings/glutes→posterior ; calves→calves ; abs→core. anterior_delts/adductors/hip_flexors→NOT_REPRESENTED.

Le client consomme les targets/components reçus et vérifie leur forme attendue ; il ne remappe pas un catalogue et ne résout aucun rôle musculaire. Une contradiction de version, identité, clé, composante ou borne conduit à une lecture non qualifiée, pas à une réparation.

## États transport / états documentaires

| Situation | Présentation attendue | Précédente |
|---|---|---|
| Chargement authentifié | Lecture en cours, MISSION disponible | Même identité/backend/fenêtre, marquée précédente. |
| AVAILABLE + OBSERVED | Faits/quantité fournis, qualité séparée | Nouvelle lecture adoptée après validation. |
| PARTIAL | Limite locale/global visible, détail des causes | Jamais promue EXACT implicitement. |
| UNKNOWN ou quantité null | Information inconnue ; faits inspectables éventuels | Aucun zéro de secours. |
| EMPTY certifié | Aucune occurrence documentée dans cette fenêtre | Pas une récupération supposée complète. |
|401 après cycle AuthSession | Reconnexion, purge du résultat propriétaire | Non exposée sous un nouveau compte. |
|406 | Contrat indisponible/incompatible | Ancienne lecture datée non actuelle si même identité. |
|422 | Fenêtre/requête refusée | Ancienne fenêtre conservée, pas de correction silencieuse. |
|503 | Lecteur indisponible, retour MISSION et Actualiser | Ancienne lecture clairement datée si admissible. |
| Timeout/réseau/JSON invalide | Lecture non confirmée | Pas d’effacement du travail/journal ; seulement mémoire du lecteur. |
| A→B / backend changé / logout | Fermer et vider avant premier paint du nouveau contexte | Jamais réutilisée, même si owner_id numérique identique. |
| Réponse ancienne / autre fenêtre | Ignorée par génération/séquence | N’écrase pas le nouveau choix. |

## Consommateurs observés et édition

ConnectedApp est le propriétaire auth/journal/outbox/session, MissionActionHost oriente FIRST_USE/RESUME/HISTORY/HISTORICAL, MissionCockpitScreen porte Préparer/Démarrer, TrainingHistoryHost conserve Progress et ses ressources. Seuls les trois premiers ont un delta proposé borné ; pas de port Progress ajouté dans cette tranche. `api/http.ts`, `auth/authSession.ts`, `shell/{ShellContext,routeContext}` restent en lecture seule.
