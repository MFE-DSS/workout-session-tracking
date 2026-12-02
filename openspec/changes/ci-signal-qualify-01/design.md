# Diagnostic et limites
## Brainstorming / Options / Risques / Choix retenu
Les options déjà retenues par le PO sont : mesurer la phase du stub et les appels parent kill/wait ; comparer la limite CORE effective seulement si les observations l'impliquent ; isoler timeout et signal injecté. Relever les temps monotoniques, pas une heure murale sensible. Aucun nouveau brainstorming ni modification d'architecture.

Choix initial : instrumentation seulement, avant tout durcissement. Le résultat initial reste UNKNOWN. Les marqueurs locaux contiennent exclusivement phases, limites OS et temps ; jamais argv, environnement, credentials, chemins utilisateur ou données personnelles. Le test utilise uniquement sa base synthétique. Les sondes ne changent ni le délai de 3s ni les signaux attendus. Les assertions strictes et le contrôle de refus demeurent.

Risque : instrumentation déplaçant une course ; un vert isolé ne démontre pas la cause du rouge. Sur Linux CI, relever l'environnement réellement constaté ; Python 3.11.18 ne qualifie pas le SCI 3.11.14. Le correctif et le merge restent HOLD tant que la cause n'est pas démontrée.

## Autorités inchangées
Worker, superviseur, lecture SQLite, DTO, mapping, TIME-01, limites et gouvernance restent intacts. Une éventuelle impossibilité de reproduire est un écart explicite, jamais un succès déduit.
