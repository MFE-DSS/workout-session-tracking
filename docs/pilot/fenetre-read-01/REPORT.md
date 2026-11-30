# FENETRE-READ-01 — fenêtre propriétaire serveur

## Brainstorming / Options / Risques / Choix retenu
L'observation serveur additive au GET propriétaire est retenue. Un décalage fixe, une nouvelle ancre et l'affaiblissement de SCI sont écartés. Un backend ancien, une réponse périmée ou une identité remplacée doivent conserver une lecture inconnue ou annulée. Le premier refus historique 422 reste de cause exclusive UNKNOWN ; l'avance appareil et le bornage canonique constituent un mécanisme suffisant reproduit, pas une attribution historique exclusive.

## Verdict
MERGED / CANONICAL_CI_PASS / CLOSEOUT_DOCUMENTARY_PUBLICATION_PENDING. Parent vérifié `179bff73ef39609345eba3a46038346d20ac4e4b`. GO et leases avant apply ; dix chemins code/tests après le seul amendement de fixture explicitement autorisé. Aucun déploiement, image, APK, OTA ou DATA autorisé par ce change.

## Comportement livré
GET `/api/mobile/v1/auth/me` conserve l'identité et ajoute une observation UTC à résolution milliseconde. Les réponses login/refresh restent inchangées. Chaque sélection 7/14/28j acquiert cette observation, puis envoie au plus un GET SCI avec sa fenêtre exacte. Délai monotone de 10 s, contrôle au départ effectif après autorisation, association exacte des bornes et annulation par génération. Aucun calcul depuis l'horloge murale de l'appareil, aucun replay SCI sur 401. L'API de fenêtre explicite, AuthSession, TIME-01, SQLite, DTO et règles SCI ne changent pas. La lecture précédente conserve sa propre provenance quand l'autorité manque.

L'observation est déclarée à la milliseconde, cohérente avec le décodeur protégé. Elle peut précéder le prélèvement physique de 0–999 µs ; un fait à cette extrême bordure entrera éventuellement au rafraîchissement suivant. Le client refuse toute observation non représentable à cette résolution plutôt que l'arrondir. Les écritures décimales équivalentes avec zéros finaux sont admises. Aucun événement historique n'est réécrit.

## Vérification locale et revue
`check_scope`: isolated ; broad ciblé auth/compte/SCI et consommateurs mobiles. Aucun full sweep local. RED conservés avant chaque réparation : champ absent, port de période absent, ressource/Host, puis trois Important de revue indépendante.

| Vérification finale | Résultat |
|---|---|
| Backend ciblé auth/compte | 72 PASS |
| Broad backend auth/compte/SCI | 105 PASS, 153,52 s |
| Broad mobile API/ressource/présentation/Host/ConnectedApp | 83 PASS, 7 suites |
| TypeScript | PASS |
| Ruff budget | 260 ≤ 548, PASS ; dette préexistante conservée |
| Bandit | PASS ; avertissement nosec historique sans finding nouveau |
| Gitleaks staged | PASS après normalisation documentaire de faux positifs d'empreintes publiques ; aucun ignore/règle modifié |
| OpenSpec strict et spec_protocol | PASS, vérification finale avant publication |

Revue indépendante fraîche du diff initial : trois Important reproduits RED puis GREEN dans les tests du candidat : attente réelle AuthSession au-delà de 10 s, 401 rejoué et divergences sous-milliseconde sur chaque borne. La précision du nouveau champ a été documentée explicitement. La fixture ConnectedApp n'ajoute que `server_now`, après décision « Autoriser ce seul test ». Rapport privé initial conservé sans effacer son verdict HOLD historique ; résolution tracée dans les logs RED/GREEN et le ledger.

## Preuve native effectivement exécutée
ConnectedApp candidat sur l'AVD Android 16/API 36 existant `AUREN_DA09_REVIEW_20261122`, package distinct `dev.auren.da09.review`, 360 dp, fonte 1,0. Bundle Metro des sources finales ; aucun binaire reconstruit ni installation QA modifiée. Serveur local loopback avec vrai routeur candidat, auth, SQLite synthétique, capture et projection SCI canoniques. Seule la frontière OS du worker est substituée par la projection en processus ; aucune qualification du runtime Linux ni d'une image déployée n'est revendiquée.

Horloge de ce seul AVD avancée d'environ 300 s ; sélections natives réelles :

| Période | Observation serveur UTC utilisée comme `until` | HTTP | Résultat |
|---|---|---|---|
| 7j | 2026-11-30T16:03:46.555Z | 200 | PARTIAL, 1 fait synthétique |
| 28j | 2026-11-30T16:03:52.467Z | 200 | PARTIAL, 1 fait synthétique |
| 14j | 2026-11-30T16:03:58.128Z | 200 | PARTIAL, 1 fait synthétique |

Chaque borne supérieure est exactement l'observation propriétaire reçue ; chaque borne inférieure est distante du nombre exact de jours UTC. Le résultat reste PARTIAL et la dernière observation non qualifiée n'est pas inventée. Les seuls POST observés sont login/refresh, zéro mutation métier. Les fixtures propriétaires A/B sont isolées dans les tests ; la preuve native concerne A, pas une campagne native B revendiquée.

L'heure et `auto_time=1` du seul AVD de revue sont restaurés ; AVD, Metro et backend locaux arrêtés, seuls les reverse 8870/8871 retirés. Un refus antérieur dû au rétablissement adbd qui avait supprimé ces reverse est étiqueté incident de banc, pas défaut produit. Les journaux initiaux et corrigés restent conservés.

Preuves privées : `/Users/martinfeldmann/auren-review/fenetre-read-01-evidence-20261130`, notamment `NATIVE_PERIOD_ASSERTIONS.json`, `NATIVE_SOURCE_MANIFEST.json`, trois `NATIVE_AHEAD_300S_*J_FINAL.png`, `NATIVE_CLOCK_RESTORED.json`, `REVIEW_RED.log`, `REVIEW_GREEN_BROAD.log` et `BACKEND_BROAD_FINAL.log`. Aucun token/mot de passe ni archive privée n'est committé.

## UI iteration
Croquis : non concerné, composition DA-READINESS-01 acceptée conservée. Inventaire : mêmes faits de la fenêtre demandée/reçue. Référence : parent canonique accepté. Delta : uniquement liaison de lecture ; arbre JSX retourné, styles, copie et baselines identiques (empreinte de rendu `d31ec0dd2fa82e3c9d3e7ab91096144ca71979d18298242840f6bc988a2c750a`). Pas de nouvel arbitrage artistique. Recette physique, TalkBack exhaustif et réserves D4 restent ouverts ; pas de certification 480 dp/grande fonte nouvelle déduite de cette preuve.

## Release distincte
Le QA et son OTA existante restent inchangés. La future livraison exige un backend qualifié servant `server_now` avant publication du nouveau client ; sur ancien backend, le refus conservatif est attendu. Image, actes opérationnels et OTA gardent leurs autorisations/protections distinctes. CI protégée, merge et closeout encore à recevoir dans l'appendice post-merge.

## Livraison post-merge
PR [#474](https://github.com/MFE-DSS/workout-session-tracking/pull/474), HEAD `069a8d5fe544bbbd6d08e9012325ef86cda69d8f`, merge `cbf278ae4e077cb2d488dff5c1b81c9d86d68abc`. Arbre identique `c526e8dac6336665d8b5baf3b090976f5126e3b0`. CI PR [46458201402](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46458201402) et canonique [46461688524](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46461688524) : 11 jobs SUCCESS chacune. Les quatre contrôles protégés exacts ont réussi ; aucun conflit ni thread bloquant ; merge par commit avec expected HEAD sous GOV-MERGE-01, sans bypass.

CI PR : 9 266 backend PASS / 3 SKIP, 1 695 mobile PASS / 147 suites, 77 contrôles visuels PASS. Résultat canonique vérifié sur le merge exact, non déduit de la seule CI PR. Sonar PR : gate OK, zéro issue nouvelle, couverture92,1 %, new_coverage100 %. Analyse canonique `68283ae2-a78d-4ce0-b4ae-7fff3d8bece3`, révision `cbf278ae…` : gate ERROR, période historique du10avril2026, conditions pondérées bugs25/code-smells20/vulnérabilités15 ; couverture92,1 %. La dette historique reste consultative selon GOV-SONAR-01, sans fermeture d'issue ni modification de seuil.

Les décisions prises sont bornées : résolution milliseconde du nouveau champ (coût de bordure0–999µs), inclusion de l'intégration auth nécessaire avant apply puis amendement explicite du seul mock ConnectedApp, et normalisation des fingerprints documentaires sans en changer les valeurs. Deux suggestions non bloquantes de la revue restent différées : automatiser aussi le remplacement d'identité pendant SCI avec la vraie AuthSession et combiner ancienne lecture/nouvelle fenêtre/refus dans un seul test ressource ; les gardes et tests voisins restent conservés. Leurs coûts résiduels concernent la couverture supplémentaire de chemins déjà gardés, pas une autorisation de modifier le domaine.

Archive OpenSpec : `openspec/changes/archive/2026-11-30-fenetre-read-01`. La PR documentaire de closeout n'ajoute aucun code produit. Après ses gates, supprimer seulement les deux branches de ce scope et son worktree propre, après ancestralité et inventaire des fichiers uniques ; conserver les preuves privées, le checkout utilisateur et les autres chantiers. Aucune image, activation, bascule QA ni OTA effectuée.
