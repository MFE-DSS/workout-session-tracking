# FENETRE-QA-ATTEST-01 — code livré, clôture documentaire
1 décembre2026.

## État factuel à la préparation
Code PR476, HEAD694e4260326c5d627b84b0acc6e875bac08b2de5, fusion commit e2cc0931bde63837ce01ab45054a5301a19ee9fb sur parent0d3f9fdc41c31e3071309b448108d106d777892a. Arbre du merge identique au HEAD testé. CI PR46655870313 SUCCESS11jobs. CI canonique46659399952 encore en cours à ce stade ; archive CLI exécutée après merge du code (1exigence ajoutée) ; publication/CI/nettoyage du closeout restent à vérifier. Aucun succès administratif anticipé.

## Comportement et périmètre
Profils policy/request/observation4.0.0 additifs, fermés au tuple source0d/imageb116/config898f/profil45df et aux trois seuls montages admis. V2/v3 conservés pour retour arrière. Health absent reste explicitement null, jamais healthy, avec HTTPS et lectures opérationnelles indépendantes obligatoires. candidate.json inchangé ; aucune attestation réelle du nouveau QA n’est fabriquée.

Périmètre produit : deux modules d’observation et leurs deux tests. Extension opérateur explicite : seul tests/test_train1d_epistemic_convergence.py pour la garde de date. Documents de gouvernance propres à ce delta uniquement. Aucun backend, SCI, TIME-01, SQLite, client mobile ou géométrie modifié.

## Vérification
- Baseline143PASS ; REDv4/downgrade10FAIL/228PASS ; GREENciblé247PASS ; broadREL03761PASS.
- Revue : acquisition réelle des fichiers corrigée vers les constantes de génération ; tests FD/bytes et appariement collecteur/client3/4. Ordre de politique/reçu fermé ; seuls les objets de montages exacts sont normalisés pour l’énumération Docker instable.
- Ancienne CI46637404451 HEAD5ff rouge : le test de profil prenait la date d’inscription01/12/2026 pour un compteur. Même échec au parent0d sans v4. L’extension d’un seul test est autorisée et tracée.
- Première exception de date trop générale signalée en revue ; regex de compteurs d’origine conservée, seul le champ d’inscription avec date de décembre valide est exclu de son analyse. Compteurs12/13 avec année, mois13 et dates hors champ restent détectés. REDadditionnel4FAIL/8PASS ; GREENmodule38PASS ; revue finale favorable.
- Broad de l’extension :491PASS dans14 processus séquentiels, tous sortis normalement0. Les deux essais monoprocessus ayant imprimé des succès puis restant en finalisation GC Python3.14 ont été interrompus143 et ne sont pas déclarés commandePASS. Aucune modification du runtime produit ou hausse des budgetsSCI.
- CI PR finale :9382testsbackendPASS/3SKIP,1695tests mobiles etTypeScript,77contrôlesvisuels. SonarPR476 gateOK, couverture92,1%,0nouveau bug/vulnérabilité/code smell. Cela ne certifie pas la sécurité globale ni ne ferme S8707.
- Ruff/budget260≤548, protocole, OpenSpec strict, Gitleaks historique2commits PASS. Banditapp medium/high PASS ; scan additionnel des modules : mêmes4LOW/1MEDIUMB108 que le parent (politique tmpfs fixe), aucune suppression ajoutée.

## Empreintes livrées
| Source | SHA256 |
|---|---|
| tools/qa_delivery/ovh_observation.py | 530ebf04d56f6cce98a5c895b4149b664a8423f2753e498174e76e5059a00bc1 |
| deploy/qa/observe_ovh.py | f2de5e771636cdbc311fb187f4c2c8f67105aecfdd4e20dcd5c308815a783a75 |

## Réserve mineure et frontières
Un appel direct au helper de validationv4 avec politique incomplète peut leverKeyError ; les points d’entrée publics refusent. Réserve différée, aucun contournement d’admission. S8707 reste suivi séparément, sans fermeture par ce chantier.

Aucune installation OVH, écriture d’acte root, création de volume QA, remplacement de conteneur, activationSCI, nouvelle image, migration, donnée réelle, APK ou OTA. La recette physique reste hors périmètre.

## Prochaine autorisation
Le [delta opérationnel](OPS_DELTA_NOT_AUTHORIZED.md) est une proposition non autorisée. L’image backend qualifiée resteb116/source0d ; le collecteur hôte livré a son propre hashf2de5e77. Une bascule récupérable exige un GO opérationnel distinct, préflight frais, sauvegarde/restauration en copie, contrôle des chemins réellement montés et doubles attestationsv4. Aucune publication mobile n’est incluse.

## Suivi administratif
Publication et CI de l’archive, vérification d’ancestralité et nettoyage des seuls éléments de ce scope seront consignés dans le reçu final indépendant après exécution. Worktrees et preuves uniques d’autres chantiers sont préservés.
