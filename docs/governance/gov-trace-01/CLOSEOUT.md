# GOV-TRACE-01 — lecteur de traces du pilote

1 décembre2026. **Implémentation vérifiée localement ; CI du candidat et merge non encore exécutés à cet instant.** Base041924715a676e2bc20b450e5ac02d5784761cdd. L'acte GO BUILD est enregistré dans le change ; scope gelé, huit chemins, aucun autre domaine modifié.

## Résultat

Une trace optionnelle pour documented-muscle-exposure relie les contrats, sources et tests aux reçus publics. Le renderer distingue les axes et SHA déclarés/rapportés ; aucun état global de release. Code livré rapporté par son reçu, qualification native SHA HOLD, QA HOLD, installation UNKNOWN, DATA/release HOLD. L'acceptation visuelle historique reste vraie dans sa portée ; sa preuve primaire était un candidat non committé et des empreintes, pas le SHA ultérieur de la PR. Le format v1 ne lui invente pas de SHA observé.

La régénération historique40fonctions/153routes→43/173 est conservée séparément de la composition GOV-TRACE dans deux diffs privés. Les42autres objets ordonnés conservent le hash caf163cf1042a27153b55796c2b2b1f94a9349a98cb79cf55e059c2defabc35f ; le suffixe YAML est identique. Quatre liens réparent leurs destinations réelles dans les archives. Le rappel GOV-MERGE est aligné sans changer l'autorité. La spec canonique n'est pas synchronisée avant l'archive du delta.

## Preuves réellement exécutées

Références :25témoinsRED avant implémentation puis39testsGREEN avec gardes existantes. Reçus :27RED/25PASS, puis68GREEN après cas de graphe supplémentaires. Rendu :5RED avant raccordement, puis74GREEN. Continuité d'archive :1RED, corrigé en pointant l'acte historique stable de la capacité ; l'acte GOV n'est pas réutilisé comme autorité du consommateur.

Revue indépendante du diff entier :0Critical,3Important et1Minor. Les quatre constats ont leurs témoinsRED réels. Passe unique : native SHA→HOLD, rejet des pièces locales/métadonnées avant lecture, casse exacte Mac/Linux, diagnostic de kind liste/dict. Résultat final ciblé+broad :98PASS (79ciblés,19broad), Ruff des deux PythonPASS, budget260≤548, protocolePASS et OpenSpec strict39/39. Pas de full sweep local redondant ; le futur CI de candidat reste obligatoire.

## Sécurité et limites

Git est interrogé uniquement pour l'index public/stagé, avec argv entièrement constant `/usr/bin/git ls-files -z`, cwd canonique, sans shell, sans argument fourni par une référence, sans sortie de contenu. Les pièces ignorées/non indexées et métadonnées sont refusées avant leur lecture par le validateur. Le résolveur exige aussi l'orthographe exacte des composantes et refuse symlinks/traversées/URI. Un root de fixture sans métadonnées Git représente une copie publique contrôlée ; aucune collecte HTTP n'utilise cette API.

Bandit ciblé brut : deux alertes Low B404/B603 sur cet appel Git ; elles sont conservées et triées comme avertissements génériques de sous-processus, sans injection de commande démontrée (exécutable/options constants, aucune interpolation/shell). Ruff S603 passe avec cet argv constant. Aucun nosec, règle, seuil, baseline ou check modifié. Les checks sécurité CI existants restent obligatoires ; ce triage ne certifie pas le produit global ni ne clôt S8707.

Le contrôle des documents n'atteste pas leur vérité opérationnelle ou une décision humaine : un document forgé concordant n'est pas détectable comme faux par ce format. Les flux sont indépendants ; aucune mutation OPS/DATA/SCI/TIME-01/mobile/runtime ou publication. L'historique append-only des prochains reçus sera aussi contrôlé par revue du diff, sans prétendre une attestation cryptographique de tout l'historique.

## Décisions d'exécution et conservation

Le protocole du dépôt remplace la consigne générique de full suite locale : ciblé+broad, puis CI réelle ; coût résiduel, dépendance au filet CI pour régressions éloignées. Les seuls headings Task du plan de build sont normalisés pour l'outil Superpowers ; original livré conservé. Le reçu build de la capacité vise son GO natif archivé, pas le GO de ce sprint ; coût, portée historique explicitement conservée. Le contrôle Git fixe suppose `/usr/bin/git` dans les checkouts Mac/Linux supportés. Aucun mineur de revue laissé sans traitement.

Neuf copies concurrentes du registre, leurs octets et diff, restent identiques. Checkout principal et paquet/source GOV-00 conservés. Le cleanup futur ne concernera que notre branche/worktree sans travail unique ; preuves et plan sont conservés hors scratch. Publication, CI exacte, merge et archive restent à consigner après leur exécution, jamais anticipés ici.

## Livraison du code et archive préparée

Code [PR478](https://github.com/MFE-DSS/workout-session-tracking/pull/478), HEADc5b7f3e7b0cf78d8c69d203aac5ad2204f23531d, merged03d1b8d42fe3fb6f31a47c8c776ecdfd28abcda. CI PR46716024020 success11jobs ; arbre de merge identique au HEAD testé. CI canonique46720120987 en cours lors de cette préparation. Aucun succès canonique anticipé.

Archive CLI après merge :2026-12-01-gov-trace-01,4exigences ajoutées,aucune supprimée/modifiée. Les exigences antérieures sont conservées et la spec canonique n’a été synchronisée qu’à cette étape. Les deux tâches de CI canonique/closeout du snapshot archivé restent suivies par le reçu final réel. Le lien du registre vise maintenant cet acte archivé. Reçus et renderer/code/tests inchangés durant le closeout. Ce PR de closeout ne sera intégré qu’après réussite du canonique code et de sa propre CI protégée.

CI code réellement lue :9447backendPASS/3SKIP,147suites/1695mobiles+TypeScript,77visuels. Sonar PR478 : Quality Gate **ERROR consultatif**,9CODE_SMELL dans le test ajouté (7MAJOR/2MINOR),0BUG/0VULNERABILITY. Les règles S5778/S9083 portent sur appels dans pytest.raises et typehint ; les témoinsRED ont échoué sur les diagnostics attendus du vrai code. Aucun finding sécurité confirmé, aucun ajustement de seuil/issue ; ces remarques de style restent consultatives. Gate branche ERROR sur période previous_version historique ; aucun verdict global d’innocuité déduit.
