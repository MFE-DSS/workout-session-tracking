# FENETRE-READ-01 — closeout

## Verdict
Code livré, archive OpenSpec préparée et CI canonique PASS. La publication de ce reçu et le nettoyage borné sont suivis dans le reçu privé final après les gates de cette PR documentaire. Aucune image déployée ni nouvelle OTA n'est qualifiée ici.

## Identités et CI
Parent : `179bff73ef39609345eba3a46038346d20ac4e4b`.
PR [#474](https://github.com/MFE-DSS/workout-session-tracking/pull/474), HEAD `069a8d5fe544bbbd6d08e9012325ef86cda69d8f`.
Merge : `cbf278ae4e077cb2d488dff5c1b81c9d86d68abc`.
Arbre identique : `c526e8dac6336665d8b5baf3b090976f5126e3b0`.

CI PR [46458201402](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46458201402) et canonique [46461688524](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46461688524) : **11 jobs SUCCESS chacune**. Les quatre checks protégés effectifs ont réussi ; aucun conflit, revue ou thread bloquant. Merge par commit avec garde du HEAD, sans bypass.

## Vérifications
Locaux : 105 tests backend broad, 83 tests mobiles dans 7 suites, TypeScript, Ruff budget 260 ≤ 548, Bandit, Gitleaks staged et historique du nouveau commit, protocole et OpenSpec strict PASS. Les témoins RED initiaux sont conservés. CI PR : 9 266 backend PASS / 3 SKIP, 1 695 mobile PASS dans 147 suites, 77 visuels PASS. Aucun full sweep local supplémentaire.

Revue indépendante du diff : trois Important reproduits puis corrigés RED→GREEN en une passe — autorisation tardive, rejeu SCI 401 et association imprécise des bornes. La résolution milliseconde du nouveau champ est déclarée ; le client refuse une observation plus fine au lieu de l'arrondir. Coût résiduel : bordure de 0–999 µs avant le prélèvement physique. Aucun DTO SCI ni événement historique ne change.

Deux suggestions non bloquantes restent différées : test avec la vraie AuthSession remplacée pendant SCI, et test combinant lecture précédente/nouvelle fenêtre/refus. Les tests voisins et gardes restent conservés ; ce sont des compléments de couverture, sans défaut fonctionnel démontré restant.

## Preuve native et préservation
ConnectedApp local Android 16/API 36, 360 dp, fonte 1,0, sources finales. Horloge du seul AVD de revue avancée de 300 s : sélections réelles 7/14/28j, HTTP 200/PARTIAL, chaque `until` égal au GET propriétaire frais. Vrais HTTP, auth, SQLite, capture et projection ; seule la frontière OS worker est substituée. Aucun résultat n'est qualifié Linux, image déployée ou appareil physique à partir de ce banc.

Zéro mutation métier observée. Horloge et `auto_time` restaurés ; seuls les processus et reverse propres au banc sont arrêtés. Arbre JSX retourné, styles, copie et baselines identiques au parent. Preuves privées hors Git : `/Users/martinfeldmann/auren-review/fenetre-read-01-evidence-20261130`.

## Sonar et réserves
PR474 : gate **OK**, zéro issue nouvelle, coverage 92,1 %, new_coverage 100 %. Canonique : analyse `68283ae2-a78d-4ce0-b4ae-7fff3d8bece3`, révision `cbf278ae4e077cb2d488dff5c1b81c9d86d68abc`, gate **ERROR** sur la période historique du 10 avril 2026. Conditions pondérées : bugs 25, code-smells 20, vulnérabilités 15 ; coverage 92,1 %. Résultat consultatif conservé sous GOV-SONAR-01, aucun seuil ni finding modifié. Aucune certification globale de sécurité.

La cause exclusive du premier 422 historique reste UNKNOWN ; le mécanisme de borne future est reproduit et traité. Recette physique, TalkBack exhaustif et réserves D4 restent ouverts.

## Frontières et suite
Dix chemins code/tests autorisés ; SCI, AuthSession, TIME-01, SQLite, writers, LOCKED et lecteur explicite conservés. Le backend QA et son OTA existante restent inchangés. Le nouveau client exige un backend servant `server_now` ; un ancien backend conserve `unknown`.

Un nouveau PREPARE_IMAGE et sa qualification isolée, puis la bascule QA et l'OTA, gardent leurs autorisations distinctes. Aucun APK, DATA ou testeur externe admis. Après les gates documentaires, nettoyer seulement les deux branches et le worktree de ce scope, après ancestralité, inventaire des fichiers uniques et conservation du ledger. Préserver les 13 entrées utilisateur, autres chantiers, preuves, QA et services.
