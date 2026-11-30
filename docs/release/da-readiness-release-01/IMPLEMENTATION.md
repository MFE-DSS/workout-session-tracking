# DA-READINESS-RELEASE-01 — livraison technique du30novembre2026

Acte : DA_READINESS_RELEASE_01_OPERATOR_BUILD_20261130. Parent source5f6ae2cce98ed2fb225d183dc78be3d4b7f518b2. Cette pièce complète la qualification read-only du29novembre sans la redater ni attribuer une nouvelle observation distante.

## Brainstorming / Options / Risques / Choix retenu

Le profilv2 refuse correctement le runtime à trois volumes et ne sait pas représenter DockerHealth absent. Affaiblir v2 ou confondre HTTPS et Docker ne permettrait pas une attestation. Le GO retient un profilv3 exact, avec les gardesv2 réutilisées et conservées. Risque principal : déclarer des valeurs de politique sans acquérir leurs témoins ; les tests séparent projection pure, contrôle de collecte et lectures réelles par FD. Une seule PR cohérente relie les deux adaptateurs du protocole.

## Contrat livré

Politique `qa-ovh-observation-policy/3.0.0`, requête `qa-ovh-observation-request/3.0.0`, reçu `qa-ovh-observation/3.0.0`. V2 garde deux volumes, User10001 et Dockerhealthy ; v3 exige les trois volumes exacts, User10001:10001, image/source/config/profil épinglés et MemorySwap2Gio. Aucun des autres budgets ni garanties réseau n'est modifié.

Le reçuv3 ne contient pas `health`. Il contient `docker_health:null`, qui représente seulement l'absence du statut Docker. Tout statut présent, dont starting/unhealthy, est refusé pour ce runtime exact. Deux lectures HTTPS santé transport et deux lectures identité, avec peer/certificat TLS, doivent coïncider entre deux observations host fraiches, liées par candidat/nonce/environnement. Ce n'est ni une certification SCI ni une santé métier extrapolée.

Les deux feuilles sont lues depuis les seules racines admises de volumes Docker. Chaque ancêtre est ouvert par FD avec nofollow, propriétaire/droits/ACL vérifiés ; les bindings restent ouverts puis sont revalidés. Les feuilles sont régulières, sans hardlink, bornées64K, aux modes exacts ; leurs octets et digests sont vérifiés avec identité FD avant/après et réouverture. Le descripteur SCI et la source dans le config privé correspondent à la politique. Aucun contenu privé n'est sérialisé.

Le préfixe Docker ambiant MUSCLE_OBSERVED_LOAD_ doit être vide. L'image/source immuable attestée et le descripteur privé sont les autorités du lanceur canonique pour les trois variables de son enfant. Le collecteur ne lit aucun environnement brut ni `/proc/environ` ; aucune inspection indépendante des flags du processus enfant n'est revendiquée.

Le candidat versionné ne change que target.source_sha, target.deployment_reference et target.configuration_sha256, pour les observations29novembre. Les sauvegardes/continuité restent historiques, donc ne valent pas preuve fraîche d'une future publication. BUILD_APK par défaut, identité native, signature et stockage restent inchangés.

## Témoins et limites de tests

RED client :2échecs/65succès ; RED collecteur :24échecs/67succès. GREEN intermédiaire :129tests collecteur/réseau. Les logs RED/GREEN restent sous garde privée dans le dossier d'évidence déjà existant.

Les tests de fichiers lisent de vrais FD, octets et métadonnées ; les commandes externes et l'autorité root des chemins fixes sont des seams explicitement indiqués, sans mutation OVH. Le Python macOS ne propose pas os.listxattr : ses tests de lecture injectent uniquement cette acquisition ACL, avec un test séparé de refus sans API. Linux CI exerce l'API ACL réelle. Cela ne qualifie pas les permissions du futur hôte installé.

check_scope classe ISOLATED ; le risque est relevé CI_INFRA conformément au GO pour l'outillage de release. Le sweep local utilise exclusivement run_local_sweep.sh, par lots/mémoire bornée. Revue indépendante, sécurité, CI HEAD et canonique restent des gates avant clôture.

Aucune modification SCI/client/stockage/TIME01, image, workflow, source scientifique, QA, compte, secret ou permission. Aucune publication/APK/OTA.

## Résultat final de cette passe —HOLD de périmètre

Après les six corrections Important de revue :143tests ciblésPASS ; broad release final652PASS/1FAIL en64,72s. Le seul FAIL est tests/test_qa_delivery_pipeline.py:78, qui attendb8fc au lieu de4abe. Le fichier reste octet pour octet identique au parent, hors des cinq chemins. L'amendement exact a été soumis ; aucun GO de ce sixième chemin n'est enregistré.

Ruff ciblé/budget, spec_protocol et OpenSpec strict36/36 passent. Gitleaks scopé ne détecte aucune fuite. Bandit app-ll passe. Le scan élargi des deux adaptateurs retrouve B108 sur le littéral du tmpfs conteneur, déjà présent dans le collecteur parent : aucune écriture temporaire host à cet endroit, aucune suppression de règle ajoutée. Le sweep local borné est interrompu au blocage de scope, sansPASS. Ni commit, push, PR, CI protégée ni merge n'est déclaré.

Le reçu machine BUILD_RECEIPT.json épingle les cinq contenus conservés. Revue et réserves : REVIEW.md. Le delta opérationnel séparé reste OPERATIONAL_HANDOFF.md. Une seule autorisation immédiate est demandée : BUILD_AMENDMENT_PIPELINE_TEST.md. Après cet acte, reprendre le témoin RED→GREEN, les vérifications finales et la livraison autonome déjà autorisée.

## Reprise après GO complémentaire30novembre

L’opérateur a autorisé le seul sixième chemin de test, sous DA_READINESS_RELEASE_01_PIPELINE_ASSERTION_20261130. Empreinte et absence de concurrence revérifiées, témoin RED1/1 reproduit avant remplacement de la seule assertion. Le HOLD de périmètre précédent reste un témoin historique ; il est levé par cet acte, pas par un contournement. Les vérifications finales et la livraison reprennent.

## Correction documentée du tier local

La relecture des critères versionnés distingue l'outillage de release du pipeline CI lui-même : aucun .github/**, scripts/**, requirements/pyproject/package.json n'est touché. Check_scope imprimeISOLATED ; il est conservativement relevéSHARED_CODE pour la chaîne de consommateursREL03. Le relèvementCI_INFRA initial était une surclassification. Le full local lent est interrompu conformément à CLAUDE§1 ; les lots passés ne constituent pas un verdict fullPASS. Le broad release intégral, les contrôles sécurité/spécification et la CI globale protégée restent obligatoires et inchangés. La CI exacte remplace le sweep global local redondant, comme l'exige cette politique.

## Verdict avant publication du HEAD

Broad release final après autorisation :653PASS/0FAIL en152,34s. Ciblé pipeline/collecteur/réseau :311PASS ; corrections de revue :143PASS. Ruff ciblé/budget260≤548, OpenSpec36/36, protocole et Gitleaks finalPASS ; Bandit app-llPASS, B108 historique du littéral tmpfs horsapp conservé et documenté. Six chemins exacts, une seule assertion dans le sixième, trois seules métadonnées du candidat et configuration mobile inchangée vérifiés. La CI protégée du HEAD publié reste à obtenir ; ce verdict ne vaut pas attestation OVH effective ou distribution.
