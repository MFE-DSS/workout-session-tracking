# Amendement proposé — attestation du QA SCI existant

Statut : PROPOSED / GO_BUILD_PENDING. Il s'agit d'outillage de release, sans nouvelle fonction produit. Aucun APK, OTA, PREPARE_IMAGE ou déploiement inclus.

## Preuve motivant le delta

Le candidat canonique référence encore sourceb8fc63ff/image5ee90ab0/config24f9b58a. L'observation HTTPS et SSH du29novembre retrouve source4abe0c1c/image30ce094f/config179df835. Le client et le collecteur d'attestation acceptent leur politique historique à deux volumes, puis refusent la politique bâtie avec les trois volumes réellement montés. Le collecteur attend aussi User10001 et DockerHealth.Status=healthy ; le runtime expose10001:10001 et State.Health=null. Son entrée principale transforme cette erreur en refus, jamais en succès. Les actes root d'activation/routage portent l'ancien conteneur. Ce ne sont pas des défauts du décodeur ou de l'instrument natif.

## Brainstorming / Options / Risques / Choix retenu

Bypasser les gardes ou qualifier null comme healthy serait une fausse attestation. Revenir à l'ancien backend pour publier annulerait une activation déjà admise et changerait le service sans mandat. Recommandation : un profil d'observation versionné, strictement borné au runtime actuel, sans toucher au moteur SCI. Ce choix reste proposé à l'opérateur ; il n'est pas enregistré comme accepté.

## Cinq chemins proposés, pas davantage

1. `tools/qa_delivery/ovh_observation.py` : accepter/vérifier le seul nouveau profil explicitement versionné ; conserver v2 sans modification sémantique.
2. `deploy/qa/observe_ovh.py` : projection fermée des observations réelles du profil, sans exposer Env, secrets ou chemins fournis par requête.
3. `tests/test_qa_delivery_ovh_observation.py` : témoins du runtime capturé, négatifs et compatibilité v2.
4. `tests/test_qa_delivery_shared_host.py` : identité activation/routage, génération nginx, isolation et mutations adversariales.
5. `docs/release/rel-03/candidate.json` : réconcilier uniquement les métadonnées de cible mesurées. Conserver APK/natif/runtime/signature et défaut BUILD_APK ; une future opération UPDATE sera explicite. Aucune référence de sauvegarde/restauration nouvelle inventée.

Documents de scope/spécification/revue/closeout associés seulement. Aucun changement de workflow, publisher, Dockerfile, dépendance, application mobile, source scientifique ou budget. Toute nécessité supplémentaire impose son delta exact avant édition.

## Profil proposé et garde de santé explicite

Proposer `qa-ovh-observation-request/3.0.0` et `qa-ovh-observation/3.0.0`, distincts de v2. Réutiliser les identités, nonce, candidate_sha256, limites et preuves de routage existantes. Le descripteur de profil SCI réutilise exactement `profile_file`/`profile_sha256` du lanceur canonique, issu d'une politique administrateur fiable, jamais de HTTP.

Admettre uniquement la topologie mesurée : data auren-qa-rel03-data RW à /var/lib/qa ; config auren-sciops01-activate-20261129-r1-config RO à /etc/secrets ; profil auren-sciops01-activate-20261129-r1-profile RO à /etc/auren-sci. Les noms ASCII exacts sont dans SOURCE_PINS.json. UID/GID10001:10001, profile0440/root:10001, digest73938238… et config179df835… doivent être attestés avec leurs parents/permissions/liens. Aucun autre volume ou flag SCI n'est admis implicitement.

La proposition doit représenter `docker_health: null` comme absence de statut Docker, jamais comme healthy. Le validateur doit exiger en plus la vraie lecture HTTPS /__qa_health={status:ok,transport_only:true}, ainsi que /__qa_version, peer TLS, routage chargé, identité image/source et cohérence avant/après. L'absence ou l'échec de l'une de ces preuves reste HOLD. Le profil v2 continue à exiger son statut Docker healthy. Cette distinction de santé est un amendement de contrat à accepter explicitement, pas une correction cosmétique de null.

Conserver réseau interne, zéro port publié, rootfsRO, cap-dropALL/no-new-privileges,1CPU/2Gio,swap2Gio,pids128,tmpfs64Mio, un seul writer ; aucun plafond augmenté. Conserver requête4096octets/sortie65536octets, commande SSH imposée, nonce et fraîcheur60s, source d'image GitHub attestée et deux lectures de routage. L'administrateur privilégié reste dans la confiance, hors protection contre compromission.

## RED→GREEN à exécuter seulement après GO

- Convertir les observations réelles capturées en fixtures expurgées : refus actuel client/collecteur, State.Health null, User10001:10001, trois volumes, ancien conteneur dans les attestations.
- Profil v2 historique toujours accepté ; v2 avec volumes/health modifiés toujours refusé. Sous v3, DockerHealth unhealthy ou starting reste refusé même si HTTPS répond200 ; une absence explicitement admise ne permet pas d’ignorer un état Docker défavorable.
- Nouveau profil exact admis seulement avec toutes les autorités ; santé HTTPS absente/fausse, digest/profil/flags divergents, volume supplémentaire ou RW, UID/GID incorrects, source/image/routage/nonce/candidat périmés refusés.
- Aucun secret/Env brut dans stdout ; root-policy non fiable, lien/substitution ou restauration d'une attestation ancienne refusés.
- Contrôles check_scope avec risque d'outillage infra relevé, tests release/collecteur/réseau et bounded local sweep si CI_INFRA, sécurité/OpenSpec, revue indépendante, CI protégée exacte et GOV-MERGE-01.

## Autorisations restant séparées

Le GO technique ne permettra pas d'installer le collecteur ou de remplacer les actes root. Un acte opérationnel ultérieur devra borner ces fichiers exacts, leur rollback, la preuve de routage chargée et la sauvegarde/export frais. La preuve privée/candidat/approbation qa-release doit ensuite être propre à la nouvelle publication. Aucun retour base ou remplacement du backend dans cette recommandation.
