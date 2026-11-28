# Scope technique exact — GO BUILD AUTHORIZED28Nov2026
Parent revérifié2291d7e4cd665e4ae658419461bf84b68f42960f ; base et leases à revérifier avant apply.

Fichiers proposés : tools/qa_delivery/server.py ; tests/test_qa_delivery_server.py ; documents associés seulement.

Ajouter l’option privée `muscle_observed_load_runtime` contenant exactement `profile_file` et `profile_sha256`. L’absence maintient DISABLED. Le chemin PROPOSÉ `/etc/auren-sci/runtime-profile.json` n’est pas un fichier opérationnel existant attesté. Transmettre exclusivement MUSCLE_OBSERVED_LOAD_ENABLED, MUSCLE_OBSERVED_LOAD_PROFILE_PATH et MUSCLE_OBSERVED_LOAD_PROFILE_SHA256 depuis ce descripteur admis ; jamais depuis l’environnement ambiant. Conserver feature_profiles BODY/NUT/LIBRARY/BUILDER et tous les contrats version/activation.

Admettre seulement un profil formel qualifié, lié à source_sha de l’image réelle, source_pinsSCI et limites exactes. Fichier régulier à lien unique, propriétaireroot, permissions0440, parents fiables, absence de liens et d’ACL modifiables, montageRO ; origine du digest contrôlée hors HTTP. Réutiliser les contrôles de confiance existants sans élargir leur politique. Le profil TEST_FIXTURE_NOT_OPERATIONAL du banc ne devient pas automatiquement un profil QA.

RED→GREEN : absent/ambiant ignoré ; descripteur admissible ; champs inconnus ; faux digest/source ; profil test/non qualifié ; fichier/parents/symlink/ACL non fiables ; coexistence feature_config ; child env exactement trois paramètres ; retrait de l’option pour rollback ; contrats QA inchangés. Scopeguard, targeted/broad QA, sécurité, revue, HEAD/CI exacts et livraison GOV-MERGE-01.

Après cette livraison uniquement, une NOUVELLE image du lanceur modifié exigera son GO PREPARE_IMAGE au SHA alors connu et son approbation GitHub. Aucun dispatch aujourd’hui ; aucun montage de code pour contourner b173. Requalifier cette future image et son profil exact. L’autorisation opérationnelle d’activation synthétique restera distincte, avec contrôle des montages, compatibilité/backup et rollback vers le paquet/configuration précédents. Aucune autorisation DATA réelle.
