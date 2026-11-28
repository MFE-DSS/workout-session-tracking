# Brainstorming / Options / Risques / Choix retenu
L’injection d’environnement ambiant contournerait la gouvernance existante. Un lancement uvicorn direct contournerait le bootstrap. Le choix approuvé est un descripteur explicite de configuration privée, validé avant lancement, sans nouvelle primitive scientifique.

Implémentation retenue : champ QAConfig distinct, non affiché, facultatif. Ne jamais accepter de paramètres SCI dans feature_environment ; le child reconstruit ses trois variables depuis le seul descripteur réadmis. Absence ou retrait du descripteur garde le comportement antérieur et sert au rollback.

Le profil a le chemin fixe proposé /etc/auren-sci/runtime-profile.json. Le chemin n’est pas configurable par une requête HTTP. Parcours ancré par descripteurs depuis /, O_NOFOLLOW sur chaque composant, root et permissions sûres sur les parents, refus ACL, feuille régulière0440 à lien unique sur montageRO. Réutiliser inspect_relative pour l’attestation des octets et load_runtime_profile pour les empreintes/limites/source. Les parents/feuille sont revérifiés après admission. Root/Docker admin reste hors modèle ; aucune qualification du futur montage QA n’est inférée des tests.

Des tests de fichiers réels utilisent des témoins de liens/permissions/octets avec une simulation explicite des métadonnées root/RO et du runtime, sur Mac. Ils ne valent pas une qualification Linux de la future image. La CI Linux valide le même code ; image et activation restent sous GO distinct. Le profil TEST/FIXTURE/NOT_OPERATIONAL est refusé par le lanceur, pas automatiquement promu.
