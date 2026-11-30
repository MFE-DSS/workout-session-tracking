# Prochaine décision opérationnelle proposée — non accordée

Autoriser uniquement le rafraîchissement de l'attestation OVH du backend QA existant, après livraison gouvernée du code DA-READINESS-RELEASE-01.

## Les quatre seules cibles d'écriture

- /usr/local/libexec/auren-qa-observe-v1 : installer les octets exacts du collecteur livré, SHA256 4e00b46a66d3104fc7a3162590f8cd3b9ddf2c4596845a007ba548e1fdf6c5b4, root:root, exécutable et non inscriptible par un utilisateur non privilégié.
- /etc/auren-qa/observer-policy.json : profil qa-ovh-observation-policy/3.0.0 fermé, conforme aux pins image30ce094f/source4abe0c1c/config179df835/profil73938238 et aux trois seuls volumes admis. Adresse et routage acquis au préflight, sans altération de la politique pour faire passer une divergence.
- /etc/auren-qa/activation-proof.json : reçu du conteneur/image/StartedAt/configuration réellement acquis, sans redémarrage ou modification du conteneur.
- /etc/auren-qa/routing-loaded.json : reçu de la configuration et génération nginx réellement chargées et de ce même conteneur, sans réécriture de vhost ni reload.

Les trois JSON sont root-owned, non inscriptibles par les autres utilisateurs, sans lien/ACL non admise. Aucun nouveau compte ni clé n'est créé ; la commande SSH imposée et les autres permissions restent intactes.

## Préflight et rollback obligatoires

Vérifier source/CI finales, hash du collecteur, identité/services/montages/permissions/ACL et état actuel des quatre cibles. Acquérir seulement les projections read-only bornées déjà prévues ; aucun environnement brut ni contenu secret n'est imprimé. Sauvegarder les quatre fichiers et leurs métadonnées sous garde privée, avec empreintes et procédure de restauration des seuls fichiers sauvegardés. Si une autre écriture est nécessaire, conserver HOLD et soumettre son delta.

Préparer les actes depuis les faits réellement retrouvés, vérifier leur cohérence, installer puis exécuter une double observationv3/HTTPS avec nonce/candidat frais et comparaison avant/après. Une divergence, unhealthy/starting, information insuffisante ou échec de contrôle conserve HOLD. En cas d'échec introduit par l'installation, restaurer les seuls quatre fichiers et vérifier l'absence de changement des services. Conserver les octets/empreintes et reçus privés des deux états.

## Exclusions

Aucun remplacement/restart de QA, changement de lanceur/config privée/SCI/route/DNS/TLS/réseau/daemon, nouvelle image, nouveau flag, donnée réelle, compte, consentement, bundle publiable, PREPARE_IMAGE/UPDATE/ROLLBACK, APK ou OTA. Le rollback ici ne concerne que les quatre fichiers d'attestation ; il ne désigne pas une action EAS ROLLBACK.

Cette proposition reste NON AUTORISÉE jusqu'à une décision opérationnelle distincte. Elle n'admet ni distribution ni pilote externe. Après attestation effectivePASS, les sauvegardes/export/restauration et preuves du futur candidat, puis la préparation/publication protégée et la recette installée, conservent leurs gates propres.
