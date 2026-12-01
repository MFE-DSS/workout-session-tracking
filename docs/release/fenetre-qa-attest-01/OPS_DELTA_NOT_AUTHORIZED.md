# FENETRE-QA-ATTEST-01 — future opération récupérable

**PROPOSITION UNIQUEMENT — NON AUTORISÉE.** Aucun fichier hôte ou service modifié dans le GO BUILD. Ce document remplace le prérequis technique ancien de la proposition03 une fois la livraison v4 vérifiée ; il ne donne pas un GO de bascule.

## Identités distinctes
Le code des validateurs est livré par la PR476 et son SHA final consigné au closeout. L’image backend qualifiée reste celle du run46608121996/tentative1, source0d3f9fdc41c31e3071309b448108d106d777892a, OCIsha256:b1163487638da5c57e1968be80eb285c017b38e0a46daeaa5abd68d65e9aee08. Aucun nouveau PREPARE_IMAGE n’est nécessaire pour le seul outillage hôte.

## Delta envisagé soumis à une autorisation distincte
- Installer uniquement les octets livrés de deploy/qa/observe_ovh.py vers `/usr/local/libexec/auren-qa-observe-v1`, SHA256 `f2de5e771636cdbc311fb187f4c2c8f67105aecfdd4e20dcd5c308815a783a75`, root:root/exécutable, chaîne de parents et ACL vérifiées. Garder une copie récupérable du collecteur installé ef9eafde… ; v2/v3 conservés pour retour arrière. Le hash intégral est une condition d’opération, pas une permission.
- Créer seulement les volumes proposés `auren-fenetre01-qa-20261201-config` et `auren-fenetre01-qa-20261201-profile`, après inventaire et preuve qu’ils n’existent pas. Conserver le volume de données existant `auren-qa-rel03-data` et son contenu historique. Aucun autre montage admis.
- Profil source0d qualifié : `/etc/auren-sci/runtime-profile.json`, SHA256 `45dfe6151c76036ac639a8df35e539096b2de7683654e1510265f2144f0706bc` ; feuille root:10001/0440, parent0550 et chaîne de confiance entièrement requalifiée.
- Configuration : source0d et ce descripteur uniquement ; autres références inchangées. SHA256 calculé de la proposition `898f5247e924228ebf219ff061f0adec5ed8beb01e9c0935fdab91f8394485d0` ; feuille10001:10001/0600, parent0700. Ne pas imprimer de secrets.
- Marqueur `/var/lib/qa/activation.json` : schéma qa-activation/1.0.0, source0d/config898f, SHA256 proposé `434055fadebe67bd5d11273d7580c0b770ca8c12bd96acceeab58f8633f923a8`. Aucun writer ou schéma modifié.
- Bascule unique de `auren-qa-rel03` vers l’imageb116 seulement après GO explicite, sans deux writers concurrents ; conserver l’ancien conteneur/config/profil/image pour retour arrière. Garder réseau `auren-qa-rel03-internal`, aucun port publié, UID/GID10001, rootfsRO, cap-dropALL, no-new-privileges,1CPU/2Gio, swap total2Gio,pids128,tmpfs64Mio et politiques existantes. Aucun changement de service personnel, DNS/TLS ou Docker daemon. Une nécessité non prévue de modifier une unité/lanceur est un delta à soumettre, pas une permission implicite.
- Rafraîchir les trois actes root exacts : `/etc/auren-qa/observer-policy.json` (policy4.0.0 et tuple fermé), `/etc/auren-qa/activation-proof.json` (nouveau container_id/StartedAt/image/config observés), `/etc/auren-qa/routing-loaded.json` (routage/génération nginx réellement chargés). Ces identités et éventuelles opérations de chargement doivent être acquises/explicitement autorisées au moment de la bascule. Ne pas inventer les reçus maintenant ni marquer candidate.json ATTESTED à l’avance.

## Préflight, sauvegarde et retour arrière exigés avant apply
Revalider la source/CI et tous les hashes, l’ancien QA4abe/image30ce/config179d/profil7393, les actes root, la propriété des ressources et le périmètre synthétique. Garder20Gio libres Mac/VPS et3Gio mémoire disponible VPS. Toute dérive maintient HOLD. Les montages sont une liste de correspondances exactes ; l’ordre d’énumération Docker ne devient pas une nouvelle autorité.

Acquérir une sauvegarde privée chiffrée fraîche des données, configurations, marqueur et quatre fichiers hôte, puis vérifier sa restauration dans des copies isolées. Conserver les références anciennes et la preuve d’absence de writer concurrent. Pour rollback autorisé : arrêter le seul candidat, rétablir les anciennes image/config/profil/marqueur/actes et route ; toute restauration de base réelle exige son périmètre exact et ne doit pas effacer de fait pour masquer un test. Aucune migration implicite.

## Recette requise après une bascule autorisée
Vérifier chemins/ACL/liens/UID/GID réels, source/image/config/profil réellement chargés, absence de variables SCI ambiantes et activation seulement par le descripteur attesté. Obtenir deux observations4.0.0 fraîches concordantes et leurs preuves HTTPS indépendantes. DockerHealth absent demeure null, jamais healthy. Faire login/refresh/auth/me serveur, GET propriétaire7/14/28j, isolation A/B/EMPTY, digests/provenance et refus, zéro mutation GET, comparaison des services avant/après. Aucune collecte personnelle autorisée ; SYNTHETIC_ONLY est une déclaration, pas une restriction d’interface garantie.

Une réussite de ce futur contrôle ne vaut toujours ni autorisation OTA/APK, ni admission DATA réelle, ni recette Android physique. Les réserves TalkBack/D4 et S8707 restent séparées.
