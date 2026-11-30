# Propriété proposée

Seuls les fichiers documentaires du présent change et docs/release/da-readiness-release-01 sont édités. Aucun fichier produit/de test existant ni candidat de release n'est modifié. Les cinq chemins de BUILD_AMENDMENT sont PROPOSED/PENDING_GO, pas des leases acquises. Les deux fichiers de configuration mobile épinglés sont read-only. Re-fetch et réconcilier les leases/concurrences après un éventuel GO technique, avant toute édition. L'ancien REL-03 reste son autorité de chaîne ; aucun état ou GO antérieur n'est réinterprété.

## Leases acquises30novembre2026

Canonique5f6ae2cc,7empreintes SOURCE_PINS identiques ; aucune modification concurrente non committée de ces chemins dans les worktrees existants. Les cinq chemins autorisés sont acquis pour ce build seulement. Configuration mobile et toute autre source read-only. Checkout principal13changements préservé. Re-fetch avant commit/merge.

## Lease complémentaire30novembre2026

Tests/test_qa_delivery_pipeline.py (chemin réel tests/test_qa_delivery_pipeline.py) acquis pour la seule assertion autorisée ; SHA256 avant5ed4ba3d2c1501dfedf1bfdee699a16e14649fc5a5ef6030096b45093bb5ea80 revérifié, aucune modification concurrente dans les worktrees existants. Les cinq leases précédentes sont conservées.
