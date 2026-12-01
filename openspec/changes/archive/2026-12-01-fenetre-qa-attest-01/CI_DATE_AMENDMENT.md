# FENETRE-QA-ATTEST-01 — extension CI d’un seul test
**PROPOSED / NOT_APPLIED.** 1 décembre2026.

La PR476 HEAD5ff1e286 est HOLD. Shard3, étape Run pytest with coverage, test `tests/test_train1d_epistemic_convergence.py:309` : « un compteur de complétude corporelle est réapparu ». Le match est `01/12` dans `<span>Inscrit le</span><b>01/12/2026</b>`. Reproduction isolée sur le parent0d3f9fd, sans v4 : même échec. Aucun compteur nouveau observé, aucun fichier produit de cette surface modifié.

## Correctif minimal proposé
Ajouter **uniquement** `tests/test_train1d_epistemic_convergence.py` au scope autorisé. Garder la requête SSR et l’interdiction explicite de « / 13 mesures ». Distinguer une date complète dd/mm/yyyy du motif de compteur ; ajouter huit cas explicites couvrant dates de décembre et vrais compteurs12/13. Aucun freeze de l’horloge, mutation de fixture/produit, skip, suppression d’assertion ou modification CI. Le patch exact est joint et reste non appliqué.

RED déjà conservé en CI et localement sur la base. Après autorisation : RED→GREEN des témoins, module concerné et consommateurs pertinents, relecture indépendante, Ruff/protocole/sécurité puis CI protégée du nouveau HEAD entier. Aucun ancien résultat réutilisé comme verdict du nouveau HEAD. Livraison/closeout selon GOV-MERGE-01, sans GO MERGE routinier.

L’extension est nécessaire car le GO actuel borne explicitement quatre fichiers code/tests, dont ce fichier ne fait pas partie. Tous les autres fichiers/contrats et exclusions restent inchangés. Aucun OVH, nouvelle image, activation, APK, OTA ou DATA.

## Décision proposée
« J’autorise cette seule extension de test et le patch exact associé, avec les vérifications, la revue et la nouvelle CI nécessaires. Aucun autre élargissement de scope. »
