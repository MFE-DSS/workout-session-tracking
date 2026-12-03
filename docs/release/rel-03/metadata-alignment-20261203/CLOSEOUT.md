# REL-03 Metadata Alignment — reçu de livraison

4 décembre 2026. **METADATA_MERGED / CLOSEOUT_IN_PROGRESS / PUBLICATION_NOT_AUTHORIZED.** Ce reçu consigne la livraison observée ; il ne certifie pas une nouvelle observation OPS ni une release.

## Identités et périmètre exact

Acte : `conversation:2026-12-03:PO-DECISION-REL03-METADATA-ALIGNMENT`, enregistré dans AUTHORIZATION.json. Parent `f5797cee086009c2e78b6e5a632b2958498cd7ba` ; HEAD de PR `721cf964f787eb898a20bd1b6669b404b444d87b` ; [PR482](https://github.com/MFE-DSS/workout-session-tracking/pull/482) fusionnée par commit `aa9961d18627b3db353bb30b7df168a00bce120c`. Arbre exact du HEAD et du merge : `c14fb8e78f09c57ef798fc1cdb160bf4d4d7ee40`.

Seules les trois feuilles suivantes de `docs/release/rel-03/candidate.json` ont changé :

| Champ target | Avant | Après |
|---|---|---|
| source_sha | `4abe0c1c25536b0557e6933d70488f4f2935821c` | `0d3f9fdc41c31e3071309b448108d106d777892a` |
| deployment_reference | `ovh:auren-qa-rel03/sha256:30ce094fa174c02e3c7b032c05d919198f91e81f94b59743366c570f847c9ad7` | `ovh:auren-qa-rel03/sha256:b1163487638da5c57e1968be80eb285c017b38e0a46daeaa5abd68d65e9aee08` |
| configuration_sha256 | `179df83526e5fcb7594a74d65c7866fe70b2a1632514fdac5e84b8e765949cc7` | `898f5247e924228ebf219ff061f0adec5ed8beb01e9c0935fdab91f8394485d0` |

Le reste du candidat est identique au parent. Deux documents propres au delta accompagnaient le patch. Ce closeout ne modifie pas le manifeste.

## Contrôles et revue

Tier DOCS ; spec protocol PASS ; OpenSpec strict 38/38 ; contrôles existants client/collecteur v2/v3/v4 247/247 ; Gitleaks diff sans fuite. Témoin RED de désalignement conservé ; GREEN d'égalité exacte après patch. Le manifeste parent reste refusé avant acquisition externe ; la préparation réelle du candidat UPDATE sur commit propre passe mais reste NON_DISTRIBUTABLE.

Revue indépendante de l'ensemble du diff : 0 Critical, 0 Important, 0 Minor. [CI47223684621](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/47223684621) sur le véritable HEAD : completed/success, quatre checks requis réussis, SonarCloud et SonarCloud Code Analysis SUCCESS. Aucun thread ou revue bloquant. Aucune relaxation ni réécriture de baseline.

Le commit canonique de merge est purement docs : aucun run push déclenché, selon la politique versionnée. Il ne faut pas inventer une CI canonique distincte ni déclarer 9 000 tests nouvellement rejoués à partir d'un verdict documentaire.

## Statut du manifeste et suite

**ALIGNED_WITH_SCOPED_OBSERVED_TARGET / NOT_RELEASE_AUTHORIZATION.** Le target concorde avec l'attestation v4 et la transaction OPS acceptée `3dc8a4281b798374086922a4a8ec5b76`. Cette concordance ne rafraîchit ni la sauvegarde, ni la continuité, ni un nonce OPS.

La qualification locale a établi la compatibilité fingerprint/schéma de l'APK existant. L'update servie observée avant ce delta était `01a22cee-33cb-7840-bdc7-0a466f026450`, groupe `326e59b0-dae4-475c-90d4-7dad146862f0`, source JS `179bff73ef39609345eba3a46038346d20ac4e4b`. Elle ne contient pas encore le correctif mobile FENETRE-READ-01 du nouveau candidat. Aucune installation actuelle sur appareil n'est déduite de ce canal.

La prochaine opération du workflow existant est un **PREPARE non distribuable au SHA intégré `721cf964f787eb898a20bd1b6669b404b444d87b`**, distinct d'une UPDATE. Ce candidat contient les trois métadonnées et possède ses propres quatre checks protégés réussis. La référence distante `docs/rel03-metadata-alignment-20261203` doit donc être conservée pour cette proposition ; l'ascendance du candidat au canonique frais doit être revérifiée avant tout dispatch. Le garde `GitHubGate.collect` exige les checks du SHA exact : aucune CI du merge documentaire ou d'un autre arbre ne lui est attribuée. Le closeout reste un descendant purement documentaire.

Le validateur de sauvegarde exige ce run préparatoire vérifié avant capture/export puis avant le dispatch UPDATE. Aucun PREPARE du candidat n'existe dans les intentions QA consultées ; leur réconciliation exhaustive et fraîche reste requise avant tout futur dispatch.

Avant UPDATE : acte distinct, run PREPARE exact, sauvegarde/export liés au candidat et leur chronologie admise, continuité effective du nouveau target, garde privée et intégrité des preuves, observations runtime/HTTPS/EAS fraîches, quotas et approbation humaine `qa-release` liée au run/candidat/preuve. Les références backup/continuity historiques sont inchangées ; aucune autorité ne leur est ajoutée par ce reçu.

## Réserves et exclusions

Lecteur scientifique inchangé. Pas de nouvelle qualification CPU/physiologique, disponibilité musculaire, DATA ni pilote externe. Réserves TalkBack/focus, D4 grande fonte, recette physique et S8707 maintenues dans leurs scopes propres. Aucun APK, build cloud, PREPARE_IMAGE, PREPARE, UPDATE, OTA, rollback ou déploiement exécuté par cette tranche.

Ce closeout documentaire a encore sa revue et CI à obtenir au moment de sa rédaction. Le statut CLOSED + CLEANED ne sera prononcé dans le reçu final qu'après merge gouverné de ce closeout et nettoyage borné du worktree et des deux branches locales, avec ancestralité et absence de travail unique vérifiées. La référence distante du candidat reste conservée pour la décision de préparation distincte. Les preuves privées et tous les autres worktrees sont conservés.
