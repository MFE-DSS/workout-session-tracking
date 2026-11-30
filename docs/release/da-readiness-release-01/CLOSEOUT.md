# DA-READINESS-RELEASE-01 — attestation REL-03 v3

30 novembre 2026. Code MERGED et CI canonique obligatoire SUCCESS. Le présent closeout documentaire et le nettoyage restent soumis à leurs propres gates ; aucun résultat futur n’est anticipé.

Parent `5f6ae2cce98ed2fb225d183dc78be3d4b7f518b2`. [PR470](https://github.com/MFE-DSS/workout-session-tracking/pull/470), HEAD `35d07d9de4f781fe5e4ca2ac03646c868b00942b`, merge `0a1840d5f5f47cfe8109ccbfd84c824683d7530a`. Arbre `2eb105bad53e806f0bc5c27b019670f7e2e8c0ce`, identique au HEAD vérifié. [CI PR46403623700](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46403623700) : onze jobs SUCCESS. [CI canonique46407249805](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46407249805) : success, onze jobs ;9265backendPASS/3SKIP,1659mobiles et77visuels. La révision analysée par Sonar est0a1840d.

## Ce qui est livré

Requêtes/reçus d'observation3.0.0 et politique3.0.0 fermée pour le seul runtime OVH épinglé. V2 conserve ses autorités, deux volumes et Dockerhealthy pour les candidats historiques. Le candidat SCI réconcilié ne peut pas revenir àv2.

V3 distingue explicitement `docker_health:null` de healthy, refuse tout statut Docker présent dans ce profil exact, et exige les doubles lectures HTTPS santé transport/identité, TLS et peer, entre deux observations host. Source/image/configuration/profilSCI, trois volumes, UID/GID, modes/liens/ACL/parents, réseau/ressources/writer et générations d'activation/routage sont vérifiés. Les feuilles restent ouvertes jusqu'au contrôle commun ; les types JSON et la fraîcheur finale sont stricts. Aucun contenu privé ni environnement brut n'est exposé par le reçu.

Trois seules métadonnées de cible sont réconciliées. Le sixième chemin de test a été autorisé séparément pour son unique assertion périmée. Aucun client, SCI, stockage, TIME-01, writer, source scientifique, schéma, dépendance, workflow ou budget n'est modifié. Les six empreintes et les autorités sont dans BUILD_RECEIPT.json et l'archive OpenSpec.

## Vérifications et revue

RED client2échecs/65succès, collecteur24/67, corrections de revue14/129, puis143/143 ciblés. Après GO assertion : RED1/1,311tests pipeline/collecteur/réseauPASS, broad release final653/653PASS. Ruff ciblé et budget260≤548, OpenSpec36/36, protocole et Gitleaks du diff et de l'historique livréPASS. Bandit app-llPASS ; le scan élargi retrouve seulement B108 historique sur le littéral du tmpfs conteneur, sans suppression ajoutée.

Revue indépendante du diff complet : six Important corrigés en une passe RED→GREEN, aucun Critical établi, trois Minor différés. Ils restent décrits dans REVIEW.md : valeurs de variablesSCI dans la sortie temporaire privée avant refus ; clés administrateurJSON doubles last-wins ; phrase du plan confondant parent de développement5f6 et runtime réellement épinglé4abe. Aucun changement pour contourner Sonar ou une baseline.

La CI PR exécute9265tests backendPASS/3SKIP,1659mobiles/147suites et TypeScript,77visuelsPASS ; quatre contrôles protégés SUCCESS. Sonar analyse35d07d9 et signale ERROR : indicateur new_code_smells_severity15 pour seuil14,12CODE_SMELL,0nouveau bug/vulnérabilité/hotspot, couverture92,1%, new_coverage non fournie. UNSTABLE dû seulement à Sonar consultatif a été consigné ; merge autorisé par GOV-SONAR-01/GOV-MERGE-01, sans bypass ou changement de seuil. S8707 du lecteur reste suivi séparément.

## Choix de vérification et limites

Le script classeISOLATED ; le tier retenu estSHARED_CODE pour les consommateurs dynamiquesREL03. Le premier relèvementCI_INFRA était une surclassification : aucune surface .github/scripts/dépendances n'est touchée. Le full local lent a été interrompu selon CLAUDE§1, sansPASS revendiqué. Le broad complet et la vraie CI globale sont conservés, aucune politique réduite.

Une PR cohérente porte les deux adaptateurs, au coût d'un diff conservé jusqu'à la revue. Le lanceur immuable et le descripteur privé sont l'autorité des flags enfant : aucune inspection indépendante de son environnement n'est revendiquée. Les tests macOS injectent seulement l'acquisition ACL absente de ce Python ; Linux CI utilise l'API réelle, mais ne qualifie pas les chemins du collecteur installé sur OVH. L'administrateur privilégié reste dans le modèle de confiance. L'arrêt initial pour le sixième chemin a conservé l'échec et les changements jusqu'au GO exact, sans considérer le sweep partiel commePASS.

## Verdicts de release distincts

1. Outillage d'attestationv3 : tests et CI HEADPASS ; CI canoniquePASS sur0a1840d.
2. Attestation effective du QA : HOLD, collecteur/actes root non rafraîchis par ce mandat. Aucune observation distante nouvelle n'est revendiquée.
3. Distribution/bundle : NON AUTORISÉS. La compatibilité native/API observée le29novembre reste une preuve datée, pas une publication ni une installation corrigée.
4. Recette physique : NON EFFECTUÉE ; réserves TalkBack/focus/D4 et DATA externe conservées.

Le seul delta opérationnel proposé est OPS_DECISION_NEXT.md : installer les octets épinglés du collecteur et rafraîchir les trois actes root exacts, avec préflight et rollback des seuls quatre fichiers. Ne modifier ni QA, route/nginx, source/image/flagsSCI, compte, secret, données, DNS/TLS ou daemon. Aucun dispatch, APK ou OTA. Après attestation effectivePASS, sauvegarde/export/restauration et preuves du nouveau candidat, préparation et approbation humaine de publication restent distinctes.

## Clôture et conservation

L'archive et le présent closeout sont préparés dans une branche documentaire, sans modifier les six sources livrées. La CI canonique du code est vérifiée ; les gates propres du HEAD documentaire, son merge et sa CI canonique restent nécessaires avant le nettoyage. Nettoyage seulement après merge, vérification d'ancestralité et absence de travail unique. Sources, preuves RED/GREEN, paquets opérateur et autres worktrees restent conservés. Les résultats de clôture et de nettoyage seront attestés après leur exécution.

## Revue documentaire du draft

Revue indépendante du seul closeout : aucun Critical ni Important initial. Arbres, six empreintes produit, cinq exigences/scénarios, appendices de stratégie et CI PR vérifiés indépendamment. Le lien d'autorisation cassé par l'archive a été requalifié Important pour conserver l'accès à l'acte exact : une seule URL corrigée RED→GREEN, contenu/date historiques et octets de l'acte préservés. Le champ de canonique est qualifié par phase :5f6 est conservé comme parent prébuild,0a1840d comme canonique vérifié après merge/CI. Les trois Minor de code ne sont pas rouverts. Aucun résultat du futur HEAD documentaire ni cleanup anticipé.

## Relevé Sonar canonique réel

Analyse de0a1840d confirmée par l'API des analyses de branche. GateERROR, couverture92,1%, new_coverage92,123125% ;9bugs et9vulnérabilités dans la période previous_version depuis le10avril2026. Aucun fichierapp n'est changé par ce scope et la PR rapporte0nouvelle vulnérabilité. Ces nombres de période ne sont ni effacés ni attribués artificiellement au delta. S8707 et les trois Minor restent ouverts. Aucun produit globalement sûr ni conformité physique n'est déduit de ces contrôles.
