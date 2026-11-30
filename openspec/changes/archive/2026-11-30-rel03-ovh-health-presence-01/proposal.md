# Corriger l’acquisition Docker Health absente

## Why
Le préflight réel du30novembre reproduit rc1 «map has no entry for key Health». Docker inspect traite .State.Health comme une erreur si la clé manque ; le if ne peut donc pas produire null. Le test précédent substituait déjà un JSON projeté et ne faisait pas exécuter le template Docker.

## What Changes
Seulement deploy/qa/observe_ovh.py et tests/test_qa_delivery_shared_host.py : garder le template v2, utiliser index sur la clé Health pour le branchement v3, préserver la projection Status quand elle existe. Rejouer la projection réellement générée contre le Docker existant, en lecture seule, sans installer le collecteur ni remplacer les actes root.

## Brainstorming / Options / Risques / Choix retenu
Accéder directement à la clé absente échoue. Émettre tout Health exposerait ses logs et changerait le contrat. Le choix retenu est index dans la condition uniquement ; Status reste borné et les états unhealthy/starting restent refusés. Risque : une preuve de template ne constitue pas une attestation opérationnelle complète ; conserverHOLD.

## Non-goals
Aucun backend/SCI/client/TIME-01, nouvelle dépendance, nouvelle configuration, activation, donnée, service, image, APK/OTA ou installation distante.
