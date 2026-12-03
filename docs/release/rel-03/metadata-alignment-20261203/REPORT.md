# REL-03 — alignement des trois métadonnées target

3 décembre 2026. GO BUILD documentaire enregistré dans [AUTHORIZATION.json](AUTHORIZATION.json). Parent `f5797cee086009c2e78b6e5a632b2958498cd7ba` ; statut à la reprise du 4 décembre : METADATA_MERGED, CLOSEOUT_IN_PROGRESS, PUBLICATION_NOT_AUTHORIZED. Le statut initial était BUILD_IN_PROGRESS.

## Brainstorming / Options / Risques / Choix retenu

Le manifeste référence l'ancien backend alors que la transaction OPS `3dc8a4281b798374086922a4a8ec5b76` est acceptée CUTOVER_VERIFIED dans sa portée attestée. Garder ces références rend le candidat incompatible avec la politique v4 du nouveau tuple. Affaiblir un validateur est interdit. Le choix opérateur est le remplacement exact de trois valeurs target, sans autre modification du candidat. Aucun nouveau choix d'architecture ni contrat n'est introduit.

Risque principal : confondre synchronisation documentaire, observation réelle et permission de publier. Les preuves OPS sont antérieures et référencées ; ce delta ne les rafraîchit pas. Les références historiques backup/continuity restent inchangées et devront être admises par les contrôles de release frais.

## Plan et ownership bornés

1. Reconfirmer canonique, SHA source/patch et absence de lease concurrente ou copie candidate sale.
2. Préserver le témoin de divergence, appliquer le patch approuvé et prouver le diff exact des trois feuilles JSON.
3. Exécuter check_scope sur le diff réel, spec protocol, vérification ciblée du contrat release et v4 ; aucun full sweep local.
4. Revue indépendante de l'intégralité du diff ; PR et CI du véritable HEAD ; merge gouverné uniquement si gates satisfaites.
5. Closeout, nettoyage des seuls éléments de ce scope après ancestralité ; reprise de la qualification release/mobile sans dispatch.

Ownership local exclusif : `docs/release/rel-03/candidate.json` et ce sous-dossier documentaire, pour cette branche. Préflight : aucune copie enregistrée de candidate.json modifiée dans les autres worktrees ; aucune mention de ce chemin dans les leases/ownership des changes actifs. Les autres worktrees et preuves OPS restent intacts. Ce delta de métadonnées ne modifie aucune spec canonique ni comportement et ne crée pas de nouveau change transversal OpenSpec.

## Vérification

- Préflight canonique et empreintes source/patch : PASS ; zéro copie candidate concurrente sale et aucune mention du chemin dans un lease actif.
- Témoin RED : les trois valeurs requises ne correspondent pas au manifeste parent. Après application du patch exact, GREEN : égalité de tous les champs avec le parent sauf les trois feuilles autorisées, et égalité du target avec celui attesté par OPS. Le manifeste parent reste refusé par le validateur v4 avant tout appel externe.
- `check_scope` sur le diff réel : DOCS ; `check_spec_protocol` : PASS. Aucun full/broad sweep local, migration check ou changement d'outillage.
- OpenSpec `validate --all --strict` : 38 PASS, 0 échec ; aucun delta de spec appliqué.
- Contrôles existants `test_qa_delivery_ovh_observation.py` et `test_qa_delivery_shared_host.py` : 247 PASS en 0,80 s. Ils couvrent v2/v3/v4, appariement client/collecteur, downgrade et refus adversariaux. Aucun test ni validateur modifié.
- Le pipeline refuse le checkout sale comme prévu (`qa_pipeline_source_dirty`). Ce refus du checkout sale ne vaut ni attestation OPS fraîche ni publication ; le résultat sur commit propre est consigné ci-dessous.
- Revue indépendante du diff entier par un agent distinct : 0 Critical, 0 Important, 0 Minor. Les réserves de recette physique et de continuité fraîche sont explicitement hors de son verdict.
- Préparation UPDATE réellement exécutée sur le commit propre `721cf964f787eb898a20bd1b6669b404b444d87b` : PASS, NON_DISTRIBUTABLE ; aucun effet externe.
- [PR482](https://github.com/MFE-DSS/workout-session-tracking/pull/482) et [CI47223684621](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/47223684621) : SUCCESS ; quatre checks obligatoires et checks SonarCloud/Code Analysis SUCCESS, aucun thread bloquant. Merge commit `aa9961d18627b3db353bb30b7df168a00bce120c`, arbre identique au HEAD testé.
- Le push canonique purement docs n'a déclenché aucun run, conformément à `paths-ignore: docs/**` ; aucun nouveau succès canonique n'est inventé. Le closeout conserve ses propres gates PR.

## Hors périmètre et réserves

Aucun champ supplémentaire, validateur, budget, client, SCI, TIME-01, runtime ou stockage changé. Aucun APK, build cloud, PREPARE_IMAGE, UPDATE, OTA, rollback, déploiement, DATA ou pilote externe. La préparation locale reste NON_DISTRIBUTABLE. Les réserves TalkBack, D4 grande fonte, recette physique et finding Sonar S8707 restent ouvertes dans leurs scopes propres. La livraison diagnostique CI-SIGNAL n'a pas établi la cause historique du SIGKILL.
