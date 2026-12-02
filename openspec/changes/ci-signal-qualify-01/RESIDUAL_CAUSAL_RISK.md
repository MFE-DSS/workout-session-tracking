# Risque causal résiduel — OPEN_UNKNOWN

Incident historique : CI canonique46724791156, job142919794563, témoin SIGXCPU recevant SIGKILL(-9) au lieu de SIGXCPU(-24). Cause UNKNOWN, constat conservé.

Treize injections Linux dans trois campagnes ultérieures ont toutes retourné -24 sans kill parent observé sur ces cas. Même image runner déclarée, pas de preuve rétroactive de l'état du kernel ou des ressources. Le cas final le plus lent montre2,582674s entre signal et lecture terminée, principalement avant wait. Cela ne reproduit ni n'explique le SIGKILL historique. La correction causale et l'effet de CORE=0 ne sont pas établis.

Admission opérateur distincte2décembre2026 : livraison des sondes seule. **Clôturer la livraison diagnostique ne clôture pas ce risque.**

À toute nouvelle occurrence : préserver run/attempt/HEAD, signal, phases du stub, appel kill éventuel, wait/timeout, statut de dump et preuve de cleanup/intégrité. Investiguer sans retry automatique, sans relaxation ni hausse de budget. Toute correction exige preuve et scope applicable. Aucun runtime SCI, OPS/DATA/RELEASE qualifié implicitement.
