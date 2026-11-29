# DA-READINESS-01 — instrument natif de travail documenté

Date :2026-11-29. Parent4abe0c1c25536b0557e6933d70488f4f2935821c. Produit limité aux20chemins de BUILD_SCOPE. GO natif et pixels explicitement accordés ; aucune admission DATA/release. Référence de décision :`openspec/changes/archive/2026-11-29-da-readiness-01-instrument/PIXEL_ACCEPTANCE_20261129.json`.

## Brainstorming / Options / Risques / Choix retenu

L’exploration préparatoire a retenu une seule fenêtre BodyMap pilotée par un index des11caméras existantes, un relevé documentaire et une piste de faits. Quatre cartes statiques ne relient pas la zone aux séries ; de nouvelles hitboxes/anatomies modifieraient des primitives LOCKED. Le choix, le G1 et les risques sont conservés dans le design et le plan du change, écrits avant code. Pas de nouvelle politique SCI, horloge, persistance ou dépendance.

## Croquis validé

G1 artistique du25novembre :`openspec/changes/archive/2026-11-29-da-readiness-01-instrument/G1_ACCEPTANCE_20261125.json`. Le croquis original, ses empreintes et sa licence restent dans`docs/design/da-readiness-01/`, sans réécriture. Le GO natif du29novembre est dans NATIVE_AUTHORIZATION.md. Le jugement final reçu :« ACCEPT — Native UI pixels, scoped. » Les six planches acceptées, comparées au parent4abe, sont conservées hors Git ; leurs empreintes et sources sont dans`docs/design/da-readiness-01/native/decision-20261129/`. La garde privée et les sept PNG sont inventoriés dans`docs/design/da-readiness-01/EVIDENCE_CUSTODY_20261129.json`. Elles ne sont pas de nouvelles baselines LOCKED.

```text
MISSION préparée → Travail documenté
  période UTC7/14/28j → BodyMap canonique + quantité + qualité distincte
  index11zones → exercice → fait effectif → sources / limites
  autres dimensions SCI sans nouvelle anatomie
Retour → même MISSION, sans START/SET/FINISH
```

## Inventaire — une information, une seule fois

| Élément | Information | Source (contrat de données) | Doublon ? |
|---|---|---|---|
| Anatomie localisée | zone sélectionnée | sélection locale et bodymap_projection.targets, preset canonique | non |
| Relevé | quantité exacte/minimale ou inconnue | window_result.documented_sets/bound/state ; aucun comptage de cartes | non |
| Qualité | état global distinct du nombre | state, coverage | non |
| Dernière observation | borne qualifiée éventuelle | last_qualified_observation, null conservé sans maximum local | non |
| Piste | mouvements et unités accomplies reçues | facts.key, executed_name/prescribed_name, set_index, reps | non |
| Fait ouvert | réglage typé, contexte, date et version | setting/context/temporal/provenance ; pas de conversion machine totale | non |
| Sources | fenêtre/capture/politiques/empreintes | window, as_of, consistency, policy_id, mapping_version | non |
| Dimensions non dessinées | trois dimensions SCI | bodymap_projection.not_represented ; pas de preset inventé | non |

Le fait sélectionné remplace la piste détaillée ; les champs techniques sont dans la profondeur de lecture. Les limites de couverture globale et de zone peuvent partager une cause ; elles restent rattachées à leurs champs propres. Aucun crédit posterior n’est additionné.

## Comparaison avec la référence validée

| Référence validée | Tranche / date | Ce qui doit survivre | Survit ? |
|---|---|---|---|
| G1 BodyMap/lecture/source | DA-READINESS-01,25novembre | localisation canonique, quantité/mémoire/provenance distinctes | oui, pixels acceptés29novembre |
| Famille pilote | DA-08,14novembre | primitives et tokens existants | oui,8empreintes inchangées |
| Préparer dans MISSION | Today/MISSION,25novembre | première prescription et Démarrer, sans nouveau départ | oui, comparaison native au parent et régression de reprise |
| FrameC/RecessedWindow/NumericReadout | références LOCKED canoniques | géométrie et rôles | oui, aucune baseline modifiée |

## Changement unique de l'itération

- Demande :« J'accepte les pixels des six planches soumises pour DA-READINESS-01, comparés au parent canonique `4abe0c1c25536b0557e6933d70488f4f2935821c`. »
- Changement : un consommateur exploratoire read-only, lié au propriétaire et au backend, accessible depuis MISSION.
- Avant/après :`01_MISSION_AVANT_APRES.png` ; instrument et parcours dans les cinq autres planches de la garde privée et du paquet Downloads, inventoriées dans EVIDENCE_CUSTODY_20261129.json. Les captures serveur distinctes sont identifiées ; aucune capture factice ne devient une réponse QA.

## Relecture des décisions — CLAUDE5.2

| Décision | Verdict et portée |
|---|---|
| HOME D1 | Contrôles natifs48dp ; référence web non transposée comme nouvelle primitive. |
| HOME D2 | Respectée : aucune revendication IA pour la projection descriptive. |
| HOME D3 | Référence legacy ; tokens natifs actuels conservés. |
| HOME D4 | Non concernée : aucun retrait web. |
| HOME D5 | Direction visuelle conservée via BodyMap et piste, pas une nouvelle identité. |
| HOME D6 | Non concernée : récupération non admise par SCI-READINESS ; aucun cycle physiologique ajouté. |
| HOME D7 | Non concernée : pas de nouvelle régularité, streak ou qualité de repos. |
| HOME D8 | Respectée : Progrès/route globale inchangés. |
| HOME D9 | Respectée : aucune séance future ou calendrier inventé. |
| SURFACES Q1 | Non concernée : connexion inchangée. |
| SURFACES Q2 | Non concernée : aucune barre de récupération. |
| SURFACES Q3 | Non concernée : état du jour décommissionné, non réintroduit. |
| SURFACES Q4 | Non concernée : Action/CalibrationRail/SET inchangés. |
| SURFACES Q5 | Un instrument structurant, mémoire ouverte ; pixels spécifiques acceptés. |
| SURFACES Q6 | Échelle web non réappliquée ; rôles natifs existants, relevé figure40. |
| SURFACES Q7 | Respectée : pas de nouvel aplat ambre souverain. |
| SURFACES Q8 / tokens bleus | Pas d’opacité décorative ou de couleur nouvelle ; BodyMap0,22 et system existants. |

Les amendements vNext et le Visual Contract natif gouvernent le mobile ; ces références web ne réactivent pas une autorité scientifique de récupération.

## Vérifications et revue

check_scope exécuté avant checks :ISOLATED mécanique, relevé à shared_code pour l’intégration TS ConnectedApp. Broad ciblé mobile/auth/MISSION/history/BODY/NUT/Library/Builder174tests/20suites et TypeScript passent sur les sources acceptées.45gardes visuelles/gouvernance Python passent ; protocole/OpenSpec strict/budget Ruff/Gitleaks de la sélection passent. Aucun full sweep backend local redondant. Le Docker local est indisponible : la CI visuelle réelle du HEAD reste obligatoire, aucun faux PASS local ni rebaseline.

Revue indépendante entière par da_readiness_native_review : aucun Critical,4Important avant correction. Préparation perdue au foreground, période14j imposée au refocus et refus406 générique : corrections RED→GREEN. Les refs de retour/focus sont présentes ; le parcours TalkBack réel reste PARTIAL sur le déclencheur exact, réserve maintenant explicitement acceptée par l’opérateur. Les régressions ajoutées couvrent aussi la Mission gelée après changement de compte et l’invalidation asynchrone sans rendu parent. Pas de nouvelle revue indépendante prétendue après la passe de correction ; résultats et témoins sont préservés.

Android16/API36/ARM64 : client local existant dev.auren.da09.review0.0.1code2, runtime exposdk58, source JS du worktree et backend QA synthétique. Ce n’est pas une preuve d’installation dans l’APK signé QA0.0.2code3.360/480dp et178,6%, taps/scroll, A/B, EMPTY7jours, pertes réseau/actualisation et retour ont été exécutés.11ensembles de lignes journal/outbox/commandes restent identiques avant/après ; pas de SET/FINISH créé par ce consommateur.

## Réserves et étapes restantes

Acceptation visuelle SCOPED, pas conformité Android globale. Focus TalkBack exactPARTIAL, navigation/parole exhaustives non qualifiées, D4 tronqué à grande fonte LOCKED, physique non exécuté. Crédit résolu non affiché ; précédente détaillée dans Sources ; test intégré du schéma complété par la comparaison native des lignes. Aucun zéro déduit d’une absence.

Les20empreintes sont celles du manifeste accepté f9c22bb0fc815b7b7b27fc1ad3408e0f1685bbd4bcaf1bbb9260a2a43f265371. PR, CI exacte, merge et closeout ne sont pas anticipés dans ce rapport prépublication. Aucun APK/OTA, déploiement ou traitement réel.

## Verdict

IMPLEMENTED + PIXELS_ACCEPTED_SCOPED, sources inchangées. Contrôles locaux applicables exécutés ; publication et CI protégée du HEAD final encore requises avant merge. Réserves TalkBack/D4/physique conservées ; aucune autorisation release.

Ce verdict prépublication est historique. Le [closeout post-merge](pilot/da-readiness-01/CLOSEOUT.md) porte la livraison actuelle : PR466 HEAD68298bf0, merge87f503ce, CI PR46290407656 et quatre checks obligatoires canoniques46292120317 success. Neuf exigences archivées dans `openspec/changes/archive/2026-11-29-da-readiness-01-instrument/` ; actes G1/GO/pixels conservés. Publication et CI du closeout, puis nettoyage, restent suivis par le reçu final après leur exécution.

## Correction documentaire du gate binaire —29novembre2026

CI PR466/run46288576976 : shard1, test_no_raw_binary_source_in_git_docs, refuse les sept PNG ajoutés sous docs. Reproduction locale RED :1échec exact. Cause : placement de sorties de revue dans un arbre interdisant les binaires ; aucun défaut de consommateur natif démontré par ce refus. Correction minimale : copies privées vérifiées par SHA256 avant retrait des seuls sept candidats Git. SVG éditable, manifestes, sources, décisions et paquets Downloads conservés ;20sources produit inchangées. Aucune extension de l’exception UIV3, de baseline, de test ou de politique. Nouvelle CI du HEAD corrigé obligatoire ; le rouge original reste préservé.
