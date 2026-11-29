# Plan de preuves — proposé, non exécuté avant GO natif

## État de cette préparation

Seuls les contrôles de documents/sources/OpenSpec sont autorisés ici. Aucun test mobile nouveau, écran, tap, changement d’appareil, backend ou binaire n’est revendiqué. Les résultats SCI-ACTIVATE-QA-01 restent des preuves du producteur, pas de ce consommateur.

## RED → GREEN après GO

| Cas | Témoin RED attendu | GREEN attendu |
|---|---|---|
| Contrat fermé | Nouveau client/décodeur absent ; réponse propriétaire/type faux non validée | Rejet extra/digest mal formé/NaN/ID non sûr/UUID/date/uniqueItems/version ou fenêtre contradictoire. |
| Transport | En-tête requis absent, GET ou timeout/corps non maîtrisé | URL fixe encodée, en-tête/bearer, cookies omis, budget de corps borné avant JSON, délai10s englobant la lecture ; aucun writer. |
| Isolation A/B | A différée rendue après loginB, ancien backend conservé | Génération/owner/backend vérifiés, purge avant paint ; aucune valeur A visible chezB. |
| Courses de période |14jours tardif remplace7jours | Séquence et fenêtre exactes ; ancien14jours reste étiqueté14jours, jamais actuel7jours. |
| Précédente | Timeout/503 transforme l’ancien résultat en actuel/EMPTY | Captures read_id/as_of/window conservées, statut précédente, rafraîchissement explicite. |
| Quantité/qualité | PARTIAL force un zéro ou une borne, date nulle remplacée | OBSERVED/PARTIAL/UNKNOWN/EMPTY séparés d’EXACT/MINIMUM ; null demeure inconnu. |
| P07 |15zones fusionnées arbitrairement,3absentes |11caméras + index3non représentées, noms canoniques exacts. |
| Posterior | Somme hamstrings/glutes ou double carte d’une clé | Union de clés effective, crédit scalaire absent, faits uniques. |
| Provenance | Nom/position sert de clé ; charge machine convertie | Identités/clé/révision exactes ; réglage machine/par outil inchangés. |
| Temporalité | Fait hors fenêtre inclus ; estimated/adjusted nul masqué | Membership/raison gardés ; aucune date qualifiée inventée, TIME-01 intact. |
| Retour | Ouverture remonte MISSION et perd Préparer ou appelle START | MISSION montée masquée, retour même choix/préparation/journal, zéro commande métier. |
| Erreurs |401/406/422/503 ou JSON cassé entraîne un parcours alternatif | Reconnexion/contrat/fenêtre/indisponibilité explicites ; MISSION disponible. |
| Accessibilité | Zone ou valeurs impossibles à atteindre à grande fonte | Rôle/label/selected, ordre et reflow ; focus retourne à son déclencheur. |

Fixtures : dériver les valeurs des tests `tests/test_muscle_observed_load_{contract,projection,writer_readback}.py` et de réponses producer admissibles ; tester le contrat sans exécuter de moteur dans le client. Les états fabriqués pour test sont étiquetés, jamais produits comme des données QA réelles.

## Broad et gouvernance

Exécuter check_scope avant toute vérification locale. Pour le build proposé, ConnectedApp impose au moins shared_code même si la détection Python classe isolated. Ciblés : trois tests API, présentation/hôte/instrument et intégration ConnectedApp. Broad : AuthSession, MISSION/orientations/retour, ressources history/weight, ownership et consommateurs Library/BODY/NUT impactables par ConnectedApp ; TypeScript et tests visuels canoniques. Pas de full sweep backend local sauf nouveau motif de tier, qui demanderait un amendement de scope s’il touchait du code serveur.

Un unique contrôle indépendant de l’ensemble du diff final ; corrections in-scope RED→GREEN. Aucun [skip ci], bypass ou nouvelle baseline implicite. Les quatre jobs protégés requis passent sur le vrai HEAD après commit autorisé ; Sonar réel consigné suivant GOV-SONAR-01.

## Campagne Android après GO

Utiliser le banc ConnectedApp local existant, distinct de l’APK QA signé, sans nouveau binaire ou OTA. Lire les vrais comptes synthétiques admis ; aucun nouvel utilisateur ni fait serveur créé. Préserver l’installation QA et ne jamais vider ses données pour simplifier l’essai.

| Preuve native | Exécution attendue / statut avant build |
|---|---|
| Source/cible | Package, sourceJS, runtime, backend, owner capturés sans credentials ; À FAIRE. |
| Lecture réelle | QA authentifié1/2 : PARTIAL avec5/1faits actuels attendus sous réserve de nouvelle lecture ; À FAIRE. |
| Fenêtre vide | GET producteur sur période réellement vide, état EMPTY reçu ; À FAIRE. |
| OBSERVED/EXACT/MINIMUM | Témoins contractuels distincts, jamais renommés QA authentifié ; À FAIRE. |
|360dp/480dp | Normal puis1,786, taps/scroll réels et commandes atteignables ; À FAIRE. |
| Zone/faits | Sélection de zone canonique, exercice, série et disclosure ; À FAIRE. |
| Réseau | Transport du seul banc interrompu, précédente datée, retour et refresh ; aucun changement réseau QA ; À FAIRE. |
| A/B | Changement compte via AuthSession, blocage outbox existant respecté sans vider le stockage ; A en vol ignoré ; À FAIRE. |
| Retour MISSION | Même source/préparation, mêmes UUID/journal/outbox avant/après ; aucune écriture SET/FINISH ; À FAIRE. |
| TalkBack | Si service disponible, navigation séquentielle/focus/annonces/selected exécutés et journalisés ; sinon UNAVAILABLE, pas PASS déduit des XML. |
| Physique | Recette séparée non couverte ; UNAVAILABLE tant que non effectuée. |

ADB est présent mais zéro appareil connecté au29novembre. Réactiver uniquement le banc existant après GO avec garde de ressources ; si cela exige un APK nouveau, conserver HOLD et présenter l’autorisation précise.

## Storyboard unique

Maximum6planches : (1) G1/lecture réelle liée à la même zone ; (2) sélection zone et quantité/qualité ; (3) exercice→série→provenance ; (4) autre dimension et posterior ; (5) précédente/réseau/reprise et isolementA/B ; (6)360/480dp/grande fonte et focus. Sources, fenêtre et type de témoin portés sur chaque planche. Joindre les captures PNG directes et la hiérarchie native utile, dans un paquet trié de moins de20références. Aucun prototype web n’est une preuve native.

## Gate final

Opérateur tranche les vrais pixels avant commit UI. Puis tests prescrits/revue/PR/CI/merge/closeout du scope ; les mêmes preuves ne certifient ni DATA réel, ni Android physique, ni release.
