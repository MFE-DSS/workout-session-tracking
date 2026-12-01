# FENETRE-QA-ATTEST-01 — proposition de GO BUILD distinct
Statut : **PROPOSED / NOT_AUTHORIZED** · 1 décembre 2026.

## Problème prouvé
`validate_v3_policy()` de `tools/qa_delivery/ovh_observation.py` et `deploy/qa/observe_ovh.py` accepte la fixture fermée du QA4abe/30ce/179d/profil7393, et refuse le tuple candidat0d/b116/898f/profil45df. Le refus est `qa_ovh_observation_refused` côté client, `qa_ovh_collector_refused` côté hôte. Aucun service distant modifié. Les SHA256 des deux modules sont consignés dans `ATTESTATION_CANDIDATE_BOUNDARY.json`.

## Brainstorming / Options / Risques / Choix proposé
Remplacer les constantes v3 détruirait la qualification de l’ancien paquet et compromettrait le retour arrière. Une liste libre ou des pins fournis par requête élargirait la confiance. **Proposition : version4 additive, tuple fermé exact ; v2/v3 conservés strictement.** Aucune nouvelle optimisation du lecteur ni reconstruction d’image backend nécessaire pour ce changement d’outillage hôte.

## Scope proposé exact
Code :
1. `tools/qa_delivery/ovh_observation.py`
2. `deploy/qa/observe_ovh.py`
Tests :
3. `tests/test_qa_delivery_ovh_observation.py`
4. `tests/test_qa_delivery_shared_host.py`
Documents OpenSpec, acte d’autorisation, revue et closeout propres à ce delta.

Ne pas modifier `candidate.json` en un état ATTESTED avant observation réelle du nouveau QA. Un futur candidat privé utilisera l’attestation effectivement obtenue. Aucune modification du backend, SCI, TIME-01, SQLite, mobile, lock ou workflow.

## Contrat fermé proposé
Ajouter `qa-ovh-observation-policy/4.0.0`, `qa-ovh-observation-request/4.0.0` et `qa-ovh-observation/4.0.0`, de même forme et de mêmes contrôles de santé/permissions/fraîcheur/isolation que v3, avec autorité exacte :
- source `0d3f9fdc41c31e3071309b448108d106d777892a`
- image `sha256:b1163487638da5c57e1968be80eb285c017b38e0a46daeaa5abd68d65e9aee08`
- configuration `898f5247e924228ebf219ff061f0adec5ed8beb01e9c0935fdab91f8394485d0`
- profil `/etc/auren-sci/runtime-profile.json`, SHA256 `45dfe6151c76036ac639a8df35e539096b2de7683654e1510265f2144f0706bc`
- volumes ordonnés : `auren-qa-rel03-data` RW → `/var/lib/qa` ; `auren-fenetre01-qa-20261201-config` RO → `/etc/secrets` ; `auren-fenetre01-qa-20261201-profile` RO → `/etc/auren-sci`.

Ces deux volumes proposés n’existent pas et ne seront pas créés par ce GO BUILD. Ne pas admettre d’autres tuples ou variantes de montages. Un changement de nom ou hash exige son acte précis. Garder mêmes origine HTTPS, environnement, UID/GID10001, réseau interne sans port publié, ressources et restrictions. `State.Health=null` reste absence ; jamais healthy. HTTPS et preuves opérationnelles indépendantes restent nécessaires.

## RED → GREEN et livraison après autorisation
1. Préserver les témoins existants et prouver le refus du nouveau candidat par v3.
2. Ajouter la prise en charge v4 aux deux côtés, sans dupliquer/affaiblir les gardes communs ; aucune modification de sémantique v2/v3.
3. Négatifs : versions croisées/downgrade ; un seul digest, mount, mode, owner, GID, lien, source ou champ divergent ; health starting/unhealthy, HTTP manquant, nonce/péremption, lecture avant/après différente, injection de chemin, incohérence root acts/candidat. Tout doit refuser.
4. Parité v2/v3 intégrale, v4 positive et observation appariée client/collecteur, preuve de santé indépendante et `null` explicite.
5. `check_scope` puis tier prescrit, tests ciblés+broad appropriés, OpenSpec strict, lint/sécurité, revue indépendante du diff entier, CI protégée du HEAD exact ; commit de merge et closeout GOV-MERGE-01 sans GO MERGE routinier.

## Exclusions
Aucune installation du collecteur sur OVH, écriture d’acte root, création de volumes QA, bascule de conteneur, activation SCI, migration, donnée réelle, PREPARE_IMAGE, APK ou OTA. Le futur hash du collecteur après merge fera l’objet de l’autorisation opérationnelle exacte.

## Décision proposée à l’opérateur
« J’autorise FENETRE-QA-ATTEST-01 sur les quatre chemins code/tests ci-dessus et ses documents associés, profil v4 additif fermé au tuple décrit, v2/v3 inchangés, tests/revue/CI et livraison GOV-MERGE-01. Aucun apply opérationnel OVH, nouvelle image, activation, APK, OTA ou donnée réelle. »
