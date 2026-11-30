# Amendement exact soumis — seul test de métadonnée devenu périmé

Statut : PROPOSED / NON APPLIQUÉ. Le GO30novembre autorise cinq chemins ; celui-ci est un sixième chemin de test, sans nouveau fichier produit.

## Témoin réel

Le broad release échoue sur tests/test_qa_delivery_pipeline.py:78 : expected b8fc63ffadba35028af9e1c92c2e48892f9fe403, actual4abe0c1c25536b0557e6933d70488f4f2935821c. Résultat :638pass/1fail. Le candidat a été correctement réconcilié dans le périmètre déjà autorisé ; l'assertion du pipeline attend encore son ancienne cible.

## Delta demandé

Autoriser exclusivement tests/test_qa_delivery_pipeline.py, dans test_tracked_candidate_prepares_for_current_canonical_schema_without_distribution : remplacer l'assertion littérale de target.source_sha par la cible exacte4abe0c1c25536b0557e6933d70488f4f2935821c. Conserver toutes les assertions, dont non-distributable, provider/URL, fingerprint/runtime et refus du schéma périmé. Aucun changement de prepare, de feature, de garde, d'environnement, de release ou d'autre test.

SHA256 avant modification : 5ed4ba3d2c1501dfedf1bfdee699a16e14649fc5a5ef6030096b45093bb5ea80.

```diff
-    assert prepared["target"]["source_sha"] == "b8fc63ffadba35028af9e1c92c2e48892f9fe403"
+    assert prepared["target"]["source_sha"] == "4abe0c1c25536b0557e6933d70488f4f2935821c"
```

Après autorisation seulement : RED→GREEN de ce témoin, broad release, sweep borné final et les gates déjà prescrites/revue/CI/GOV-MERGE-01. Aucun GO de merge routinier nouveau. La relecture indépendante du diff autorisé continue ; ses défauts in-scope restent couverts par le GO existant. Aucune opération OVH ou publication.

## Acte ultérieur30novembre2026

ACCEPTED par réponse opérateur « oui go » au delta exact ; référence DA_READINESS_RELEASE_01_PIPELINE_ASSERTION_20261130. Témoin RED1/1 puis311tests pipeline/collecteur/réseauGREEN. Le texte PROPOSED ci-dessus reste le document soumis, non une autorisation reconstruite.
