# Delta opérationnel suivant — NON EXÉCUTÉ

Le GO technique30novembre ne permet aucune écriture sur OVH. La livraison ne rend donc pas le collecteur installév2 compatible et ne rafraîchit aucun acte root. Distribution toujours HOLD.

## Un seul delta à soumettre après merge

1. Sauvegarder sous garde privée les octets, empreintes et métadonnées des quatre seuls fichiers concernés, ainsi que l'identité de conteneur et la génération nginx observées. Vérifier le rollback avant mutation.
2. Installer uniquement les octets du collecteur livré `deploy/qa/observe_ovh.py` à `/usr/local/libexec/auren-qa-observe-v1`, propriétaire root et non inscriptible par les utilisateurs non privilégiés. Conserver la commande SSH imposée existante ;v1 dans son nom ne change pas les profils wire2/3.
3. Remplacer uniquement `/etc/auren-qa/observer-policy.json` par le profilv3 fermé issu du runtime réellement revérifié, avec source4abe0c1c, image30ce094f, config179df835 et profil73938238. Adresse/route/génération doivent être acquises, jamais copiées d'une preuve ancienne comme fait courant. Tous les parents, ACL, liens et montages restent à vérifier réellement.
4. Rafraîchir uniquement `/etc/auren-qa/activation-proof.json` et `/etc/auren-qa/routing-loaded.json` depuis le conteneur et la génération nginx réellement chargés, après contrôle des commandes read-only, du réseau et du writer. Ne changer ni conteneur, ni route, ni nginx, ni lanceur/config privé/flagsSCI. Une divergence matérielle maintient HOLD et exige son propre delta.
5. Exécuter la double observationv3/HTTPS avec nonce/candidat frais. Vérifier aussi le rollback des quatre fichiers sauvegardés. Conserver les preuves et comparer services avant/après.

L'acte opérationnel exact devra épingler les SHA-256 finaux du collecteur livré, de la politique et des actes générés au préflight ; ce document n'est pas une permission d'utiliser des placeholders ou d'appliquer une identité périmée. Aucun nouveau collecteur, secret, clé ou service n'est créé ici.

## Avant bundle et publication QA

- Attestationv3 effective PASS sur le QA réel ; image/source/API/SCI/runtime et l'APK existant compatibles.
- Sauvegarde/export/restauration et continuité propres au candidat, sans réutiliser les anciennes dates comme preuve fraîche.
- Intention de préparation unique réconciliée, bundle/proof exacts et garde privée. Toute action PREPARE/UPDATE/ROLLBACK requiert son mandat distinct.
- Approbation humaine qa-release liée au candidat/preuve/run, puis publication compatible autorisée séparément. Aucun dispatch dans le GO technique.
- Vérifier l'updateID réellement installé ; recette physique distincte. DATA externe et attribution testeur restent séparées.

## Réserves conservées

Administrateur privilégié/hôte dans le modèle de confiance ; aucun attesteur ne certifie un root compromis. Dockerhealth absent n'est pas un PASS Docker. SonarS8707 du lecteur SCI reste suivi sans fermeture ici. TalkBack exhaustif, focus, D4 grande fonte et appareil physique gardent leurs réserves existantes. L'attestation ne valide aucune récupération musculaire.
