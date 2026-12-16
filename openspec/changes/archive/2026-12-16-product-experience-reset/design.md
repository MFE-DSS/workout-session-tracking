# Direction proposée - Le carnet de séance

Statut : DESIGN_DIRECTION_ACCEPTED_WITH_AMENDMENTS ; consolidationR2 admise ; BUILD_NOT_AUTHORIZED. Canonique e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e. Un seul gate : EXPERIENCE_DIRECTION_AND_MIGRATION_REVIEW.

## Brainstorming / Options / Risques / Choix retenu

Continuer CP4/V2 séparément préserve le travail mais maintient la rupture entre surfaces. Remplacer globalement le thème V1 modifie aussi calibration, BODY et toutes les baselines, avec un blast radius inutile. Choix proposé : une seule famille de présentation cible pour le parcours vertical, ports métier conservés, anciennes géométries maintenues pour leurs vrais consommateurs et références historiques. Pas de troisième exploration artistique ou de nouvelles variantes de palette.

## 1. Direction d'expérience

Le produit se lit comme un entraînement personnel, pas comme une console technique. La séance possédée domine Programmes quand elle est connue. Le programme reste un modèle ; sa sélection est une consultation, pas un départ. L'Action est transversale et garde la série courante identifiable. Une même surface claire porte charge et répétitions, avant et après l'enregistrement. Le journal retrouve le même fait. La suite n'est proposée que par les permissions existantes.

Signature proposée : fond charbon neutre, typographie système ample mais calme, un bloc clair pour l'objet actif et un seul accent bleu pâle pour l'action. Les listes utilisent le rythme et les séparateurs, plutôt qu'un cadre autour de chaque information. Aucune anatomie décorative ni microglyphe à apprendre. La distinction de marque doit se vérifier par un test sans logo ; elle n'est pas acquise par ce dossier.

## 2. Tâches et fréquence - hypothèses de conception

| Fréquence supposée, à mesurer | Tâche | Priorité |
|---|---|---|
| Chaque série | Lire le mouvement, renseigner deux valeurs, comprendre l'enregistrement | accès immédiat, grande cible |
| Après une série / interruption | Comprendre état local/reçu/relu et poursuivre sans dupliquer | même objet, actions issues du contrôleur |
| Chaque séance | Retrouver la séance, consulter sa structure, la terminer explicitement | reprise dominante ; structure facultative |
| Entre séances | Relire un fait et la proposition actuellement admise | faits avant graphiques ; décision sourcée |
| Occasionnel | Composer, filtrer, corriger, approfondir la science | navigation secondaire reconnaissable |

Ces fréquences ne sont pas des résultats d'analytics. La préférence PO pour une préparation dans le même objet est conservée. Onboarding/calibrage n'est pas présenté comme résolu par un parcours qui commence à la reprise.

## 3. Grammaire commune

- **Commande** : bouton rempli, verbe et objet ; une seule commande dominante par état. Le style ne crée aucune permission. Enregistrer désactivé n'est pas une preuve d'erreur ; les champs indiquent Saisir/Modifier.
- **Valeur modifiable** : unité et libellé persistants, repère d'édition visible, saisie directe. La valeur ne se copie pas depuis la consigne ou la référence.
- **Navigation** : ligne avec libellé et chevron ; pas de fond primaire. Retour à l'objet courant et son focus, sans remonter un parcours imposé.
- **Sélection** : bordure neutre + mot sélectionné + état accessible ; aucun check de réalisation. Une ligne de structure ne change pas le curseur.
- **Fait / statut** : non interactif sauf détail explicite, mot et symbole en plus de la couleur ; données et horodatages de leur vraie source.
- **Sources** : divulgation progressive, jamais suppression des inconnus. Le corps principal porte ce qui change l'action ; la profondeur porte versions, contexte et exactitude temporelle.

## 4. Chronologie de la preuve

| Évidence existante | Lecture utilisateur | Commande candidate, si déjà permise |
|---|---|---|
| Brouillon | À renseigner / saisie en cours | Enregistrer la série une seule fois après validation |
| Écriture locale en cours | Enregistrement sur l'appareil | indicateur occupé ; pas de deuxième commande |
| Durable local / pending | Sur cet appareil, envoi en attente | Vérifier l'envoi via récupération existante |
| inflight sans réponse certaine | Réponse à vérifier | récupération de la même intention, aucun nouvel UUID |
| ACK seulement | Reçu par le serveur, lecture à vérifier | Relire le résultat ; pas de fait actuel confirmé |
| Fait courant relu | Enregistrée et relue | Voir la suite si le contrôleur le permet |
| Refus | Refusé, à examiner | journal / résolution explicite existante |
| Résolution | Version serveur retenue | afficher le fait actuel, pas l'ancienne saisie rejetée |
| suppression / non complété relu | Réalisation non confirmée, relue | pas de coche de série accomplie |
| lecture manquante | Lecture indisponible ou précédente | réessai de lecture ; jamais liste vide par défaut |

Ne pas unifier cette chaîne avec Legacy : son `serverStateOf='synced'` ne fournit pas automatiquement une preuve de relecture V3. Un adapter Legacy garde « accusé de réception » et n'affiche « relu » qu'avec une autorité de lecture disponible. UNKNOWN n'est jamais une couleur de succès. Le texte d'heure distingue `performed_at`, `completed_at`, estimated et adjusted, sans présenter une heure estimée comme une heure physiquement vérifiée.

## 5. Parcours démontré et données

Le prototype reconstruit une chronologie de conception autour du fait synthétique existant : propriétaire3, séance3, se_id15, série29/S1 sur2, leg-extensions-assises, 17,5 kg affichés ×9 répétitions, révision1, `2026-12-05T22:27:00.687751+00:00`. Le nom humain provient du catalogue ; la série2/id30 n'est pas confirmée dans cette fixture. Sept mouvements et prescription8-12/90s sont reçus, pas inventés. Le programme d'origine reste inconnu. Le snapshot de la même fixture nomme cette occurrence « Première séance » ; la proposition n'en fait pas un programme personnel. En produit le libellé ne peut venir que de la MISSION RESUME confirmée du même propriétaire/séance/profil, sinon repli Séance#3.

Les écrans prêt/édition/pending/ACK sont des reconstitutions, non des observations historiques du serveur. Le prototype ne crée aucun op_id et n'enregistre rien. Le cas catalogue est un contre-exemple séparé du témoin `libraryWitness.json` : Push A/7 mouvements/21 séries, sans rattachement artificiel à séance3. La bibliothèque indisponible est un état de conception explicite, pas une conclusion sur une panne iPhone.

La révisionR2 supprime le compte à rebours fictif.90s est uniquement le repos prescrit ; durée observée absente et permission non établie dans le prototype. En produit, seul le temps et la permission fournis par les autorités existantes pilotent la suite. Aucun entraînement futur, poids suggéré ou score n'est déduit des valeurs enregistrées.

## 6. Design system cible - proposition unique

| Rôle | Valeur proposée |
|---|---|
| canvas / surface / surface2 | #121418 / #1D2026 / #282D35 |
| texte / secondaire | #F4F1EB / #B2B6BE |
| objet actif / texte / secondaire | #F1EFEA / #181B20 / #535B67 |
| action / texte | #BAD7F2 / #121418 |
| sélection / bord utile | #C4C9D1 / #707887 |
| attente / refus / confirmé | #F1C788 / #F2B3AD / #B9D8BF, toujours mot + symbole |

Typographie : police système iOS/Android, pas de nouvelle dépendance ; corps17/24, label14/20, titre28/32, valeur44/48 à100%, chiffres tabulaires. Ni capitales techniques systématiques, ni réduction des valeurs à grande fonte. Les tailles sont des propositions de tokens, pas une nouvelle géométrie canonique appliquée.

Grille4/8/12/16/24/32 ; marges24,20 à360. Cibles48 minimum, primaire56 minimum, hauteur intrinsèque quand le texte grandit. Espace8 minimum entre cibles. Rayons14 pour commande,20 pour objet de reprise,22 pour la série ; pas de contour décoratif ni d'effet de luminescence. Le contour de champ et le focus restent perceptibles en monochrome. Les ratios mesurés des paires effectives sont dans SOURCES et le dossier de recette.

Une seule valeur a un seul porteur pour un même objet. Prescription et réalisé sont deux faits distincts même quand leur nombre coïncide. Aucun pourcentage de séance accompli n'est dérivé d'un simple ordinal S1/2. Les séries prévues, reçues et relues ne partagent pas un compteur ambigu.

## 7. Reflow, saisie et navigation

100% : deux champs couplés, unité adjacente. 160/200% : champs verticaux, hauteur intrinsèque, défilement ; pas de font cap masquant le contenu. En édition, en-tête compact avec exercice et série, retour/annulation lisible, corps centré sur le champ actif. Le pied ne contient que l'action utile ; les disclosures secondaires reviennent après édition. Le champ actif et son unité doivent rester visibles au-dessus de l'IME réel. Les captures HTML vérifient seulement le schéma de conception.

VoiceOver/TalkBack : noms Charge affichée en kg et Répétitions réalisées ; annonces distinctes du receipt ; groupes de faits atomiques ; retour au déclencheur exact ; cible active avec sélection annoncée ; pas de déplacement du focus pendant une annonce réseau. Échec de retour de focus = FAIL/PARTIAL, pas validation déduite d'une API appelée. NativeTabs conserve les quatre destinations, Action n'est pas un onglet. Dans le prototype borné Aujourd'hui/Profil restent signalés hors parcours, pas un faux produit complet.

## 8. Migration et suppression

Une seule famille cible `ui/experience`, pas sessionV3/sessionV4 ni copie de CP4. Le vertical remplace tous ses points d'entrée ensemble. V1 reste comme référence/fixture et chez les consommateurs réellement non migrés. Les branches G1-A/V2/CP4 restent des sources épinglées, pas des prérequis à merger et pas des imports entre worktrees.

Le legacy ExecutionScreen et CompleteScreen sont gardés pour leurs fixtures V1 ; les nouveaux consumers prennent leurs ports existants via un changement d'import nominatif dans ConnectedApp. Les fonctions d'orchestration de ConnectedApp sont hors scope. MissionActionHost et le cadre MISSION sont inclus pour éviter une page d'entrée encore dans l'ancienne grammaire. Le BodyMap et la calibration restent des autorités protégées.

Après admission : geler le registre de consumers ; interdire tout nouvel usage des anciens tokens dans le core ; remplacer le core en une tranche ; prouver zéro import runtime CP4/sessionV2 dans le core. Dans un lot ultérieur nommé, migrer BODY/Nutrition/onboarding avec les mêmes tokens, puis supprimer une ancienne primitive seulement si aucun vrai consumer runtime ne reste et si ses témoins historiques sont archivés/adaptés explicitement. Le dossier ne laisse pas une deuxième direction permanente au choix de chaque développeur. Les sorties futures et leurs gates sont dans MIGRATION.csv, sans date de suppression inventée.

## 9. Risques et limites

Le meilleur dessin ne prouve pas la compréhension. La distinction de marque, la lisibilité au gym, le focus, l'IME natif et les appareils physiques restent UNKNOWN. Le banc iOS actuel est capturable mais non pilotable ; Android exige BENCH_READY et son autorisation opérationnelle propre. Les121,353s/stale_identity de V2 restent ouverts ; aucun correctif causal n'est inclus. Ils peuvent bloquer une recette end-to-end, sans invalider la préparation de design.

La réécriture d'une surface riche Legacy risque d'omettre skip, substitution, refus, corrections ou abandon. L'inventaire de callbacks et les tests de parité sont obligatoires avant remplacement. Une donnée non accessible dans les props n'est pas inventée ni récupérée par un nouvel endpoint. Toute extension de permission, writer, DTO ou contrôleur est un arrêt et un amendement distinct.

Libellé utilisateur proposé pour confirmed_readback : « Enregistrée et vérifiée ». La source reste une relecture de l’état courant, pas une vérification physique. ACK affiche toujours une vérification encore nécessaire. Le mot relu reste dans les sources et dans les critères techniques, sans changer de sémantique.

Métadonnée de reprise : projection nominative proposée dans BUILD_SCOPE.md. LibraryHost est inclus seulement pour le passthrough et le rejet de métadonnées incompatibles ; aucune logique de contrôleur, nouvelle lecture ou permission ne change.

## Consolidation R2 A–E (ne rouvre pas la direction)

## A — Trois notions temporelles indépendantes

1. **Repos prescrit** : `prescription.dose.rest_seconds` (90s dans cette source) ou transition existante. C'est une consigne, pas une durée accomplie.
2. **Durée observée** : aucun champ admissible ne l'atteste dans cette fixture. Afficher non disponible ; ne pas soustraire deux horodatages pour fabriquer une durée de repos physique. La valeur manquante ne devient ni0ni90.
3. **Permission de continuer** : seul le résultat existant de `workPermissionV3(state, serverNowMs)` et les gardes du contrôleur décident. Ne pas utiliser un timer de présentation, le retour d'ACK, le style d'un bouton ou la fin d'un nombre affiché comme autorisation.

`remaining_ms` peut être restitué dans le futur produit quand il vient de l'autorité existante et reste temporellement qualifié ; il ne devient pas une durée observée. Temps non fini ou transition/horodatage manquant conserve `OBSERVATION_ONLY/REST_TIME_UNKNOWN` selon le domaine. Une échéance atteinte ne contourne ni CURRENT, ni WAIT_SYNC, SETUP, les révisions ou l'identité. Les chemins Legacy gardent leurs autorités propres.

Le prototype R2 n'exécute aucun compte à rebours :90s est explicitement prescrit, durée observée absente, permission non établie. Aucun accès à TIME-01 n'est simulé. Les libellés de saisie actuelle et de consignation d'une réalisation passée restent distincts, selon la permission déjà offerte ; enregistrer un fait passé ne confère pas le droit de faire la série suivante.

## B — Intention, lecture et preuve ne sont pas interchangeables

| Intention utilisateur | Port produit existant à préserver | Résultat non déductible du toucher |
|---|---|---|
| Vérifier un départ UNKNOWN | `onVerify` → `LibraryOpeningController.verify()` | aucune création/réussite supposée ; adoption propriétaire explicite après readback seulement |
| Vérifier la séance propriétaire | même garde d'ouverture/hydratation existante, sans nouvelle cible | une lecture indisponible ne devient pas séance connue |
| Réessayer la bibliothèque | `onRefresh` du Host inchangé : hydrate existant puis resource.refresh | ni liste vide ni catalogue confirmé sans lecture valide |
| Vérifier une livraison SET | récupération/sync existante puis relecture | aucun nouvel op_id, payload ou SET logique créé par ce geste |
| Relire un ACK | relecture courante existante et ses gardes | ACK seul ne devient jamais fait courant vérifié |

La sync existante peut, selon son contrat, retenter le **transport de la même opération persistée**. Distinguer nombre de requêtes HTTP et nombre de commandes logiques : un seul UUID et aucune double application. Ne pas ajouter de retry, ni imposer artificiellement zéro POST à toute récupération SET. La vérification du départ UNKNOWN ne crée pas un deuxième START.

Dans le prototype corrigé, les boutons Vérifier/Réessayer ne changent pas la qualification : ils enregistrent seulement une intention de démonstration en mémoire et affichent qu'aucune issue n'est fournie. Les contrôles externes de scénarios peuvent montrer un ACK ou un fait relu fictif ; ils sont séparés, explicitement nommés, sans réseau ni persistance et interdits dans le code produit. Revenir depuis UNKNOWN ne charge pas automatiquement la fixture « séance connue ». Le catalogue canonique reste un contre-exemple séparé, sans association artificielle au propriétaire3.

## D — Jeu de faits et chronologie de conception

| Repère | Identité / contenu | Statut de preuve |
|---|---|---|
| F0 | Propriétaire3, séance3, exercice15, leg-extensions-assises ; nom de séance « Première séance » provenant du snapshot synthétique | source archivée ; aucune nouvelle lecture QA |
| F1 | **S1 = set_id29, set_index1**, première des2séries de ce mouvement ;17,5kg affichés×9répétitions, révision1, `2026-12-05T22:27:00.687751+00:00`, estimated=false | fait fourni par la fixture synthétique archivée ; pas nouvel événement |
| F-avant | Fait précédant S1 dans le même contexte | aucun fait antérieur qualifié fourni pour S1 ; cela ne prouve pas un historique global vide |
| F2 | **S2 = set_id30, set_index2**, observation absente/non confirmée dans la fixture | une autre série ; aucune valeur réalisée reprise depuis S1 |
| P0/P1 | Reconstitution de S1 avant F1 : prêt, puis saisie17,5/9 | brouillon de conception, pas état serveur actuel |
| P2/P3 | S1 pending puis ACK | scénarios de démonstration externes ; aucun reçu/commit SQLite observé dans le prototype |
| P4/P5 | S1 « Enregistrée et vérifiée », puis journal du même set29/révision1 | reconstitution de la lecture du fait F1 ; aucune relecture native nouvelle |
| P6 | S2 envisagée comme série suivante | ni réalisation, ni sélection de commande, ni permission déduite |

Le fait source S1/F1 n'est pas un « fait antérieur » utilisé pour préremplir S1. Dans cette démonstration il constitue l'issue archivée autour de laquelle on reconstitue la saisie. Il ne devient pas une réalisation de S2. Les mêmes17,5/9 sont conservés dans les images appariées ; une modification volontaire dans le prototype reste une variante fictive, pas une correction historique.

Le numéro affiché vient du set_index canonique (base1) ; set_id29 n'est pas un index et la position de tableau0 n'est pas une série0. Le prototype ne possède aucun op_id historique et n'en fabrique pas. Les champs « current » de la source JSON initiale décrivent sa fixture archivée, jamais le QA actuel.

Pour la future recette native après GO : allouer une fixture synthétique neuve par les services existants, consigner ses vrais IDs/UUID/révisions avant interruption puis relire le même fait. Les numéros29/30 ci-dessus restent des références de conception ; aucun SET historique29,44ou58 n'est rejoué. Aucune migration ou modification de donnée réelle.

## C — Incréments internes, une seule admission et une seule livraison

I0→I5 constituent le découpage du même scope. Chaque incrément établit sa parité et ses tests ciblés, puis l'exécution continue sous le futur GO BUILD. Aucun micro-GO d'incrément, aucune PR de libellé ni publication partielle. Une même famille de présentation et un seul verdict de convergence sur le parcours.

Les checkpoints avant acceptation native sont des patches et empreintes privés, pas des commits UI anticipés. Un incrément local vert n'est ni JOURNEY_PRESENTATION_COHERENT, ni PHYSICAL_ACCEPTED. Avant tout commit UI, conserver l'exposition et le jugement pixels obligatoires ; CI/merge/closeout seulement selon les gates existantes. Tout changement hors allowlist ou d'autorité interrompt uniquement le delta concerné et demande son amendement précis.

## E — Recette prioritaire : la boucle principale sans aide orale

Le témoin prioritaire est une exécution complète : **retrouver/reprendre la bonne séance → identifier la série → saisir les valeurs fictives → expliquer le résultat → retrouver le même fait**. Structure, catalogue et suite sont des contre-exemples ou tâches secondaires ; leurs succès isolés ne compensent pas un échec de cette boucle.

Pour chaque étape, enregistrer réussite autonome, premier geste, temps, hésitations(>3s selon le protocole proposé), erreurs de cible/commande, retours inutiles et aide. Demander ensuite une reformulation de local/ACK/état relu sans enseigner ces mots pendant la tâche. Une aide orale empêche le PASS autonome de l'étape ; conserver le résultat et son motif. Intégrité technique et compréhension ont des verdicts séparés.

Mesurer aussi l'identité du fait retrouvé (propriétaire/séance/exercice/série/version), pas seulement une valeur numérique égale. Toute duplication logique ou fausse confirmation est bloquante. Les seuils qualitatifs déjà proposés restent des critères à admettre, pas des résultats. Le protocole ne prouve ni PMF ni récupération physiologique.

Toutes les observations humaines, natives et physiques restent UNKNOWN tant qu'elles ne sont pas exécutées avec les autorisations applicables. Le prototype et ses vérifications automatiques ne fournissent aucun PASS utilisateur. Aucun nouvel acte DATA ou pilote externe n'est déduit.

La limite « pas de référence antérieure fournie pour S1 » ne supprime pas le contrat existant : pour une S2 réellement admise, S1 peut être son repère précédent si les identités, contexte, ordre et révisions passent les gardes déjà en vigueur. Cela ne copie jamais S1 comme réalisation de S2 et ne généralise pas contextTarget.

## Admission documentaire R2 enregistrée

Acte PO R2 ADMISSION du15décembre2026 : R2_ADMITTED / BUILD_NOT_AUTHORIZED. AmendementsA–E traités ; exceptionsA1–A6 acceptées consolidées sous gates existantes.22/20/3/16 et I0–I5 inchangés. Aucun changement de code, canonique visuel, données, commit ou merge. Prochaine décision : GO BUILD distinct.


## GO BUILD enregistré — 15 décembre 2026

L’acte CARNET-R2-GO-BUILD-20261215, réponse opérateur « GO » au texte exact proposé, autorise le build R2 et les huit transferts nominatifs. Les mentions BUILD_NOT_AUTHORIZED précédentes sont historiques. Allowlist inchangée. Pixels PENDING ; aucune publication autorisée.
