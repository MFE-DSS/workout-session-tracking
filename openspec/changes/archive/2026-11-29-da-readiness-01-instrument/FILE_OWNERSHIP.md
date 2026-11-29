# Propriété et leases proposées

Base4abe0c1c ; préparation dans spec/da-readiness-01-native. L’ancien spec/da-readiness-01 et ses fichiers uniques restent inchangés. Les fichiers docs de cette préparation sont seuls édités.

Les20chemins produit exacts de BUILD_SCOPE constituent la demande de propriété **PENDING_GO_BUILD**, pas des leases acquises ni une preuve de libération concurrente. Trois fichiers partagés : ConnectedApp.tsx, MissionActionHost.tsx, MissionCockpitScreen.tsx ; deux tests MISSION associés. Les autres fichiers proposés sont neufs et propres au consommateur.

Avant apply : re-fetch, comparer les hashes à SOURCE_PINS, relire les statuts et changements des worktrees concurrents et toute lease nouvelle ; acquérir explicitement ces cinq surfaces partagées dans le relevé du change. Aucune registry centrale de lease n’a été trouvée dans le git commun ; aucun fichier de propriété actif canonique ne revendique ces chemins à cette lecture. Cela ne certifie pas l’absence de travail non publié. En cas de claim concurrent, préparer le patch partagé isolément et réconcilier après libération, sans écraser l’autre scope.

Lecture seule : auth/transport commun, Progress, journal/SQLite/TIME-01/exécution/SCI et primitives. Ne pas les modifier pour simplifier le consommateur. Un dépassement de la liste produit nécessite l’amendement précis avant édition.

## Acquisition après GO29novembre2026

Source canonique et hashes revérifiés4abe0c1c ; seuls docs de préparation présents dans ce worktree. Les20chemins produit du scope sont acquis pour ce build ; les cinq surfaces partagées correspondent aux hashes SOURCE_PINS et aucune modification concurrente de ces fichiers n’est présente ici. Réconcilier à nouveau tout changement distant avant commit/merge ; aucun autre scope ou worktree modifié.

## Libération produit après fusion29novembre2026

PR466, HEAD68298bf0b485db65af0a47b288e31ff0e7049436, merge87f503ce338a3cebabf3cc098874d608b3c07b4e. Les20chemins produit, dont les cinq surfaces partagées, sont libérés pour de futures leases. La branche de closeout ne modifie que documentation/specification. Aucun fichier concurrent ni worktree antérieur libéré ou supprimé par cet acte. CI canonique46292120317 réussie ; publication/CI de la clôture documentaire et nettoyage restent suivis par le reçu final.
