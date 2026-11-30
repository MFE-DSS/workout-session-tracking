# DA-READINESS-RELEASE-01 — qualification QA exacte

29 novembre2026. Canonique distant revérifié : `5f6ae2cce98ed2fb225d183dc78be3d4b7f518b2`. Les quatre contrôles protégés de ce SHA sont toujours success. DA-READINESS-01 reste CLOSED+CLEANED ; ses20sources acceptées ne sont pas modifiées.

| Décision | Verdict | Portée réelle |
|---|---|---|
| Candidat techniquement compatible | **PASS borné — JS_ASSETS_ONLY** | APK/natif, fingerprint, stockage et contrat serveur/décodeur concordent. Aucun bundle nouveau n'est encore préparé/attesté. |
| Distribution QA autorisable maintenant | **HOLD** | Attestation de release historique incompatible avec le runtime actuel ; métadonnées et actes périmés, preuve fraîche et autorisation propres au candidat manquantes. |
| Recette physique | **NOT_RUN** | Aucun Android connecté aujourd'hui. L'update installée actuelle n'est pas vérifiée ; la preuve émulateur22novembre reste historique. |

## Brainstorming / Options / Risques / Choix retenu

Réutiliser directement l'ancien paquet de release serait trompeur : ses identités OVH ont changé. Revenir à l'ancien service ou enlever les contrôles sortirait du mandat. Choix de préparation : mesurer sans modifier, qualifier la compatibilité source/binaire/contrat et présenter un seul amendement d'attestation REL-03. Aucun développement produit, opération de release ou changement scientifique appliqué.

## Identités vérifiées

| Objet | Identité / preuve |
|---|---|
| APK existant |0.0.2/code3 ; `dev.auren.releaseqa02` ;107473584octets |
| Octets APK |SHA256 `3c637734e5a0eccf08458882bb8d96a6aad8c30608fc1cb2a45e4ad013ab0082`, recalculé aujourd'hui |
| Signature |apksigner verify réussi ; certificatSHA256 `12b13109a2a41e2e2c0e97578364793e659a7548da4ce210d0dbd2f912f4bc75` |
| Source native |`3bd4099941f2affe77fb9c3cfa97b1450b49ee74` ; buildEAS6df72a9b-09c1-4dac-8965-44bacd195db2 |
| Fingerprint/runtime |SDK Expo réellement exécuté sur le canonique : `8c3af5dabc725e61d226a83fea20d90d94fdae6d`, identique à l'APK |
| Stockage |hash canonique `691c7acd7cfb3b7d8e6700c3c00aab85ac97ed32cecb127b7c9976194ee9ea29`, identique au reçu natif |
| API QA |`https://qa.spignos.com` ; source4abe0c1c25536b0557e6933d70488f4f2935821c |
| Image effectivement exécutée |`sha256:30ce094fa174c02e3c7b032c05d919198f91e81f94b59743366c570f847c9ad7` ; conteneur0af8cb08… actif |
| Schéma serveur |`program_builder_operations_01`, renvoyé par /__qa_version ; API first-session-runtime/3.0.0, inventaire plan-calibration-inventory/2.0.0 |
| Configuration |SHA256 `179df83526e5fcb7594a74d65c7866fe70b2a1632514fdac5e84b8e765949cc7`, relu sur le fichier réellement monté |
| Profil SCI existant |SHA2567393823870a2dc71e6d3ef273e27b5897c6a014d81be7d010ec46c9ebfabf083 ; RO,root:10001,0440 ; aucune modification ni réadmission scientifique |

Sources natives, package/lock, app/config/EAS et fichiers de stockage : aucun diff entre source native3bd et le canonique dans ces chemins. Le module canonique classify_update retourne JS_ASSETS_ONLY ; cette classification ne donne pas une permission de publier.

Le manifeste APK impose minSDK24 et targetSDK36 ; compileSDK37. Les permissions ont été extraites : réseau, notifications, biométrie, vibration/veille, badges, overlay et anciens accès de stockage limités jusqu'à API32 sont notamment déclarés. Leur présence ne prouve pas une demande ou un usage effectif et ne vaut aucun consentement DATA. Aucune permission nouvelle par OTA ; aucun nouveau binaire produit. Les preuves natives antérieures portent sur Android16/API36 émulateur, pas sur tous les appareils admissibles au minSDK.

## État EAS réel et installation

Projetc7243bfc-29b3-4486-aafe-e69b9c904bbe, canal/brancheqa, plateformeAndroid, runtime8c3af5da. Les validateurs GraphQL canoniques en lecture seule confirment les bindings preview et l'absence de rollout actif. Le manifeste réellement demandé via le canalqa livre le même updateID que l'observation indépendante de la brancheqa :

- updateID `01a203b0-9d02-77a1-a50e-0b83010dd954` ; groupe `94e8ce03-f86b-4201-8e2b-8dbb48332592` ; JS `9dd90ac777d21291939bdf6b03d9a4b43ca59d21` (TIME-01).
- Le lien APK existant répond200 au HEAD aujourd'hui ; aucune pérennité/absence d'expiration future garantie : `https://expo.dev/artifacts/eas/5uPTJPCwyDMh82mnsG5ACzasz-fTFJlW02pneanv_P4.apk`.
- Le binaire conserve les défauts du JS embarqué3bd ; un retour implicite à l'embedded n'est pas le rollback connu-bon. TIME-01 est le target actuel à préserver.
- ADB ne retrouve aucun appareil connecté. Aucun démarrage, installation, mise à jour, clear-data ou lancement d'émulateur effectué pour cette qualification.
- La recette TIME-01 du22novembre prouve les cas bornés sur l'update ci-dessus ; elle ne prouve ni sa présence sur un téléphone aujourd'hui ni7heures de suspension.

Le CLI EAS local historique a été retiré avec son cache ; aucun paquet réinstallé. Les lectures utilisent les validateurs GraphQL du dépôt, le endpoint Expo et le SDK fingerprint existant. Les quotas, droits effectifs de publication et assets d'un nouveau candidat seront réacquis dans la chaîne protégée ; ils ne sont pas déclarés qualifiés ici.

## Contrat réel du consommateur

GET propriétaire `muscle-observed-load/1.0.0` sur les deux comptes synthétiques déjà admis. Les corps reçus sont passés dans **decodeMuscleObservedLoad du canonique courant**, pas dans un décodeur réécrit :2/2acceptés et2/2attributions à l'autre propriétaire refusées. ÉtatPARTIAL conservé pour les deux ; aucune quantité complète, date ou récupération déduite. La fenêtreUTC est explicite dans les preuves. Authentification des comptes existants seulement ; aucun writer métier, nouveau compte, prescription ou observation produit.

Le header Cache-Control est présent deux fois avec no-store ; une première égalité de chaîne naïve donnaitfalse. La qualification sémantique des directives confirme no-store, sans modifier le serveur. Le manifeste Expo est multipart : la première lecture JSON simple était un harnais inadéquat, ensuite remplacé par un parse MIME du corps complet. Ces échecs de sonde ne sont pas des bugs produit ni des rouges RED→GREEN revendiqués sur le produit.

## HOLD exact de la chaîne de release

| Garde | Attente historique | Observation actuelle |
|---|---|---|
| Candidat : source/image/config |b8fc63ff /5ee90ab0 /24f9b58a |4abe0c1c /30ce094f /179df835 |
| Deux validateurs de politique OVH |dataRW +config auren-qa-rel03-config RO |dataRW +config SCI RO +profil SCI RO ; nouveau profil refusé par les deux validateurs |
| Utilisateur exact du collecteur |10001 |10001:10001 |
| Santé Docker |State.Health.Status=healthy |State.Health=null ; HTTP/__qa_health répond200/ok/transport_only |
| Actes root activation/routage |identité de l'ancien conteneur |ne correspondent pas au conteneur actuel |

Les noms ASCII complets sont dans SOURCE_PINS.json. La politique historique est acceptée par les validateurs, sa variante contenant les montages réels est refusée. project_runtime sur le runtime capturé rencontre d'abord Health=null/TypeError ; main capture ce type et termine en refus. Aucun succès n'a été fabriqué. Le protocole2.0.0 ne décrit pas ce nouveau profil : ce HOLD est distinct d'une indisponibilité du backend, qui répond.

Les quatre contrôles GitHub du canonique restent success. L'environnementqa-release conserve son approbateur humainMFE-DSS et interdit le bypass administrateur. Aucun dispatch n'est fait. Les décisions de merge passées et approbations OTA déjà consommées ne s'étendent pas à un nouveau candidat.

## Retours arrière et frontières

Le rollback OTA connu est une republication compatible, pas une restauration SQLite ni le JS embarqué défectueux. La recette historique de republication dff03f3 ne démontre pas une récupération depuis une mauvaise OTA. Le targetTIME-01 possède sa recette émulateur bornée ; ses limites temporelles restent celles enregistrées. Le nouveau bundle consolidé ne devient pas known-good avant sa vraie installation/recette.

Le conteneur backend de rollbackb81e1442…/image5ee90ab0… est toujours présent et arrêté ; aucune bascule ni restauration DB exécutée. Cette voie backend est distincte du rollback JS et ne doit pas être employée pour masquer un refus de release. Les sauvegardes/restaurations SCI déjà enregistrées restent historiques ; une capture/export de release fraîche sera nécessaire.

S8707 reste un finding séparé ouvert ; les permissions observées et les SHA ne constituent pas une certification globale. DATA personnel/pilote externe reste non admis par ce mandat. SYNTHETIC_ONLY est le périmètre opérationnel, pas une restriction techniquement imposée par l'app. Réserves TalkBack/D4 et recette physique conservées.

## Seule décision suivante proposée

Accepter le [BUILD_AMENDMENT](../../../openspec/changes/archive/2026-11-30-da-readiness-release-01/BUILD_AMENDMENT.md) d'attestation REL-03 : cinq chemins bornés, aucun développement produit. Il devra admettre explicitement le nouveau profil versionné, notamment la différence entre absence de Docker Health et preuve de santé HTTP. Aucun changement appliqué avant ce GO.

L'installation du collecteur/rafraîchissement des actes root restera un GO opérationnel distinct après la livraison technique ; publication sous approbation humaine du candidat/preuve exacts ensuite. Aucun APK nouveau n'est justifié par les preuves natives présentes. L'export du bundle final et sa distribution restent non effectués.

## Validation de cette préparation

check_scope ISOLATED (fichiers documentaires neufs), protocole PASS, OpenSpec strict36/36, Ruff260≤548, Gitleaks de la sélection sans secret.130tests ciblés/broad des contrats de release/observation/réseau et protocole passent ; ils valident les gardes existantes, pas un profilv3 déjà réalisé. Revue indépendante : aucun Important ni blocage documentaire ; négatifs DockerHealth unhealthy/starting explicitement ajoutés au futur plan. Aucune modification d'un fichier versionné existant, aucun commit/push/PR ni CI nouvelle ; les quatre checks du source canonique sont revérifiés à leur SHA exact.
