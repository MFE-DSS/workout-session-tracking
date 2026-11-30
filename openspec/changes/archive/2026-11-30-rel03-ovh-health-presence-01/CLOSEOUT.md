# REL03 Health presence —closeout du30novembre2026

## Verdict
Code corrigé et livré ; CI canonique verte. Rafraîchissement opérationnelHOLD, aucune installation du nouveau hash. Ce closeout ne clôture pas le change OPS distinct et ne vaut ni attestation installée, ni autorisation de release.

## Livraison exacte
Parent4583269300952127bec9846c2ae3b15d8062699f ; PR472 HEADd820e374c29bb9e0588259cf857737f715da52f5 ; merge75ad7d7a3d189082cfbbca376ea239deba4c2032. Arbre identique27aaef3fddf00a662e16650694eb53da577ab5f4.

CI PR46420244476 et canonique46423535384 :11jobsSUCCESS chacune, dont quatre checks requis.9265backendPASS/3SKIP,1659tests mobiles/147suites etTypeScript,77visuels sur chaque run. Aucun full sweep local :tierISOLATED,143ciblés et653release broad. Ruff/budget260≤548, protocole etOpenSpecPASS. Gitleaks historique du diffPASS. Bandit strictement identique aux octets du parent :B404/B603/B108, aucun finding nouveau.

## Cause et preuve
Le template v3 accédait directement à State.Health, clé absente du Docker réel. Le if échouait avant la branche null. Condition index uniquement ; v2, projection Status et gardes conservés. RED réelrc1, garde de projection9FAIL ; GREEN143tests et template réellement généré rc0/null. Nouveau collecteurSHA256ef9eafdea4bfb3b95d761f9fb9925f0f9375566a3d2f63f3fda231b895762ac9.

Deux lectures complètes du collecteur candidat, avec actes proposés en mémoire à partir des faits réacquis, ont réussi sur le vrai hôte et la même génération. Ce sont des preuves de candidat ; les actes root installés restent anciens. Deux lectures HTTPS indépendantes de version et santé transport concordent ; DockerHealth reste null.

## Revue et Sonar
Revue indépendante du diff :0Critical/0Important/0Minor. La demande d’isoler la tranche OPS dans sa propre livraison est appliquée. SonarPR472OK :0nouveau bug/vulnérabilité/hotspot/code-smell ;coverage92.1%,new_coverageabsent. Analyse canonique ab24cfef-8ed8-4366-9a3a-bba957ba3ca0 révision75ad7d7 :ERROR sur sa période historique, conditions pondérées new_bugs_severity25,new_code_smells_severity20,new_vulnerabilities_severity15 ; résultat réel conservé selonGOV-SONAR-01. Ce n’est pas une certification globale de sécurité. S8707 n’est pas modifié.

## État opérationnel et récupération
Les quatre fichiers,32services actifs et conteneurs ont été comparés avant/après les lectures :identiques ; même conteneur/image/démarrageQA. Sauvegarde chiffrée des quatre fichiers, déchiffrement authentifié égal, restauration des octets/modes en copie isoléePASS. UID/GID sont conservés comme métadonnées ; aucune restauration root réelle effectuée. Sauvegarde et preuves restent privées. Aucune autre donnée, service, conteneur, profilSCI, route, compte, secret ou installation mobile modifiés.

## Prochaine décision distincte
Le paquet OPS initial épingle le collecteur4e00b46a. Son remplacement par ef9eafdea4bfb3b95d761f9fb9925f0f9375566a3d2f63f3fda231b895762ac9 doit être explicitement autorisé pour les mêmes quatre cibles et gardes. Préflight/sauvegarde devront être réacquis au moment de l’application ; double attestationv3/HTTPS installée, comparaison des services et rollback limité restent requis. Aucun PREPARE_IMAGE,APK,OTA,activationSCI,distribution ouDATA admis.

Nettoyage après livraison documentaire : supprimer seulement les deux branches propres après ancestralité et absence de travail unique. Le worktree contenant la tranche OPS en attente reste conservé. Les13entrées du checkout utilisateur et les autres worktrees/preuves restent hors nettoyage.
