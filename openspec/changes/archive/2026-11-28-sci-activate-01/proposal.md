# SCI-ACTIVATE-01 — GO BUILD enregistré le28novembre2026
## Why
L’image b1733ba2/source513e16cb passe la campagne contrôlée. Son bootstrap filtre cependant les trois paramètres SCI : le témoin natif BOOTSTRAP_DISABLED vérifie leur absence. Un flag ambiant ne peut pas activer le lecteur par ce lanceur.
## What Changes
Raccordement explicite d’un descripteur runtime SCI validé depuis la configuration privée aux trois paramètres existants. Absence = DISABLED. Pas d’héritage ambiant.
## Non-goals
Aucun moteur, writer, SQL, DTO SCI, budget, politiqueP07, client, donnée réelle, infrastructure appliquée, déploiement, APK ou OTA. Ce futur GO technique ne vaudra ni PREPARE_IMAGE ni activation.
