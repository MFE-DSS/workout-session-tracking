# Autorité de correction bornée

DA_READINESS_RELEASE_01_OPERATOR_BUILD_20261130 autorise deploy/qa/observe_ovh.py et tests/test_qa_delivery_shared_host.py, profils v2/v3 et négatifs. CLAUDE.md §4 et GOV-MERGE-01 incluent les corrections dans ce périmètre. L’opérateur demande le30novembre « tu peux continuer sur ton critical path ».

Ce correctif rétablit uniquement la sémantique déjà autorisée : une clé Docker Health absente doit être projetée null, jamais healthy. Aucun nouveau profil, contrat ou fichier produit. Installation du nouveau hash NON AUTORISÉE : le paquet OPS accepté ne permet que4e00b46a66d3104fc7a3162590f8cd3b9ddf2c4596845a007ba548e1fdf6c5b4. Le rafraîchissement resteHOLD avant toute écriture distante.
