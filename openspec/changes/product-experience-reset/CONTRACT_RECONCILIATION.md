# Amendements A1–A6 consolidés R2 — base acceptée, application non autorisée

**DESIGN_DIRECTION_ACCEPTED_WITH_AMENDMENTS.** L’acte PO accepte la direction Carnet de séance et A1–A6 comme base de déverrouillage. Cette révision intègre A–E et est admise ; son exécution exige encore un GO BUILD distinct. Aucun canonique modifié et aucun GO BUILD, commit ou merge. La palette est une direction de conception, pas une contrainte permanente.

| ID | Contrat historique concerné | Remplacement et consumers exacts | Dépréciation / garde |
|---|---|---|---|
| A1 | FRAME-C-V1 / RECESSED-WINDOW-V1 comme obligation pour toute surface | ExperienceScreen et objet actif clair ; Programmes, Action, Journal, cadre MISSION et faits de Progrès | géométries historiques conservées ; pas de nouveau consumer core ; suppression seulement à zéro consumer restant |
| A2 | NUMERIC-READOUT-V1 et surfaces B1/B2/B3 comme passage obligé | ValuePair contrôlé, champ natif avec libellé/unité et reflow | ne modifie pas NumericReadout/CalibrationRail ; aucune borne ni sémantique SCI nouvelle |
| A3 | SEMANTIC-TOKENS-V1 / BACKBONE / UI_BLUEPRINT pour le core | famille tokens unique décrite dans design.md | préserver les états, pas l'association esthétique historique ; ancienne palette réservée aux consumers legacy nommés et aux fixtures |
| A4 | EXECUTION-SCREEN-V1 / COMPLETE-SCREEN-V1 / MISSION-SCREEN-V1 | nouveaux consumers Legacy, présentation V3 et cadre MISSION ; props/handlers conservés | V1 original et77baselines intacts ; nouvelles références nominatives après pixels |
| A5 | D4 / glyphes et conventions de commande | conserver routes et bar native ; labels et teintes de la famille cible | symboles natifs SF/Material via NativeTabs épinglé ; anciens assets conservés comme références historiques, pas de nouvel asset |
| A6 | conventions CP4/G1-A/Active Set V2 encore locales | réemploi des acquis de comportement/test, une seule nouvelle composition transversale | aucune obligation de merger ces scopes pour le faire ; leases transférées nominativement seulement après GO |

AUREN mark, app icon, BodyMap, mapping, CalibrationRail et contrats scientifiques : inchangés. Le choix de retirer l'anatomie décorative du premier plan n'en retire ni les sources ni l'accès aux faits documentés.

## Critères natifs proposés (tous UNKNOWN avant observation)

Matrice iOS et Android distincts ; viewports disponibles 360/480 unités de layout, texte100/160/200%, clavier système réel. Documenter dimensions observées, OS, runtime, bundle exécuté et code source. Un simulateur n'est pas un appareil physique ; le prototype HTML n'est aucun des deux.

- Valeur active, unité, exercice, série et action non cachés par IME/safe area ; autre champ atteignable par scroll et focus.
- Cibles48 minimum, espacées8 ; boutonprimaire56 minimum et hauteur flexible. Mesurer réellement, ne pas déduire depuis les tokens.
- Retour exact après Structure, Journal, annulation et source ; ordre VoiceOver/TalkBack utile ; pas de focus perdu lors des mises à jour réseau.
- Corps et commandes restent lisibles à200%, sans ellipsis critique ni réduction automatique de police.
- Pending/ACK/readback/refus distinguables en monochrome et par le lecteur d'écran.
- Un START/SET/FINISH au maximum par intention ; UUID, timestamps, versions et payload inchangés ; lecture indisponible ≠ vide ; null ≠0.
- Reprise après interruption sur fixture nouvelle ; aucune commande historique44/58 rejouée. Série72 et diagnostics conservés dans leur portée. Pas de campagne métier avant BENCH_READY.

## Test de compréhension sans assistance - protocole à admettre

Ordre de tâches : retrouver l'entraînement, reprendre, identifier la série, saisir17,5/9, expliquer le résultat pending puis ACK puis relu, revenir après interruption, retrouver le même fait, expliquer la prochaine action réellement disponible. Aucun indice oral, ni démonstration préalable. Le modérateur n'explique pas les CTA ; s'il aide, aide comptée et tâche autonome FAIL.

Pour chaque tâche : premier geste, réussite autonome, erreur de destination/commande, temps, hésitations(>3s sans action), retours inutiles et reformulation de l'état. Conserver FAIL/UNKNOWN. Mesurer à part intégrité technique et compréhension. Test iPhone physique puis Android physique indépendant ; utilisateurs futurs et collecte de feedback soumis aux décisions DATA applicables.

Seuils proposés, non résultats : 0 duplication/false-confirmation pour toute exécution ; 5/5 premiers testeurs identifient séance et série et retrouvent le bon fait sans aide ; au moins4/5 identifient chaque action prioritaire en10s ; aucune confusion persistante ACK=relu ; une hésitation récurrente chez2personnes déclenche analyse. Échantillon5 = diagnostic qualitatif, pas preuve PMF, efficacité clinique ou généralisation statistique. Le PO peut amender ces seuils dans le même jugement.

## Gates et décision

DIRECTION : acquise avec amendements PO ; admission de la révision consolidée encore requise avant un GO BUILD distinct. BUILD : acte distinct + scope/leases frais, RED/GREEN/TS/scope/revue/CI suivant règles. PIXELS : une revue native du parcours exact avec contre-exemples, avant commit UI. PHYSICAL : compréhension et lecteurs d'écran réellement exécutés ; indisponibilité UNKNOWN. RELEASE et DATA : actes distincts.

Verdicts futurs séparés : BUILD_VERIFIED ; JOURNEY_PRESENTATION_COHERENT dans la couverture précisément testée ; PHYSICAL_ACCEPTED ; RELEASE_AUTHORIZED. Aucun n'est acquis ici. Le prototype n'autorise aucun GO BUILD ou merge.

## Conditions communes de A1–A6, consolidées après décision PO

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

## Disposition A1–A6 sans réouverture artistique

- A1 : mêmes surfaces cibles ; leur hiérarchie ne fabrique aucune preuve temporelle ou de lecture.
- A2 : mêmes readouts contrôlés ;90s reste un repos prescrit, jamais une durée observée ou un réalisé.
- A3 : mêmes rôles sémantiques et ratios à vérifier ; aucune couleur n’accorde une permission. La direction de palette n’est pas un verrou permanent.
- A4 : remplacement des consumers avec parité temporelle, Legacy/V3, preuves d’envoi et chronologie nommée ; anciennes références inchangées.
- A5 : navigation/retour et réessai ne réinitialisent pas l’intention UNKNOWN, l’identité ou la sélection ; symboles natifs et quatre destinations conservés.
- A6 : incréments internes et migration unique ; sources/tests/témoins CP4, G1-A, V2 préservés ; aucun merge préalable imposé ni import du prototype.

A1–A6 ne sont pas redemandés individuellement. L’admission porte sur cette consolidation ; le GO BUILD restera séparé.

La limite « pas de référence antérieure fournie pour S1 » ne supprime pas le contrat existant : pour une S2 réellement admise, S1 peut être son repère précédent si les identités, contexte, ordre et révisions passent les gardes déjà en vigueur. Cela ne copie jamais S1 comme réalisation de S2 et ne généralise pas contextTarget.

## Admission documentaire R2 enregistrée

Acte PO R2 ADMISSION du15décembre2026 : R2_ADMITTED / BUILD_NOT_AUTHORIZED. AmendementsA–E traités ; exceptionsA1–A6 acceptées consolidées sous gates existantes.22/20/3/16 et I0–I5 inchangés. Aucun changement de code, canonique visuel, données, commit ou merge. Prochaine décision : GO BUILD distinct.


## GO BUILD enregistré — 15 décembre 2026

L’acte CARNET-R2-GO-BUILD-20261215, réponse opérateur « GO » au texte exact proposé, autorise le build R2 et les huit transferts nominatifs. Les mentions BUILD_NOT_AUTHORIZED précédentes sont historiques. Allowlist inchangée. Pixels PENDING ; aucune publication autorisée.


## DM-01 — apply local autorisé, 15 décembre 2026

Acte CARNET-DM01-GO-BUILD-FINAL-20261215 : remplacer seulement la grammaire de ValuePair et les outils d’édition de ses trois consumers admis. Valeur+unité+espace forment une cible ; aucun Saisir/Modifier/Terminer visible dans la fenêtre. Lire les faits non éditables sans faux tap. Tokens globaux et primitives historiques inchangés. Nouveau port onEndEditing purement présentation ; Legacy fermeture→commitEdit→echo canonique→clic explicite, sans submit différé. Cette exception locale ne vaut ni master global, ni pixel accepté, ni baseline, ni autorisation de release.
