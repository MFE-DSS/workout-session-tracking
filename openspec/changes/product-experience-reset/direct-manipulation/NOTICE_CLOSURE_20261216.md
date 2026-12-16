# AUREN - Carnet R2 / DM-01 - synthèse du candidat

16 décembre 2026. **NOTICE_VERIFIED_LOCAL / AX_HOLD / INTEGRATION_HOLD.** Le correctif de notice est appliqué et revu. Le candidat complet n’est ni fusionné, ni CLOSED+CLEANED. Les sources non committées et toutes les preuves sont conservées.

## Correction terminée dans son périmètre

L’acte PO « DM01 NOTICE CLOSURE » autorise le patch exact `5cada86472f65ea66e9f59b1a51890efa5df6475b17f6a8298cb6db99987c9b9`. Les deux pins et trois leases externes ont été revérifiés ; aucun cwd observé dans les worktrees concurrents, sans en déduire une preuve exhaustive d’absence d’écrivain.

Seuls ContextualInstrument.tsx et ContextualInstrument.test.ts diffèrent du candidat AX précédent. Le diff appliqué est identique octet pour octet au patch autorisé : mêmes messages failedVerify et c.notice, même propriété polite, déplacés hors des options et retirés de leur ancien emplacement.46autres sources code/tests/banc restent inchangées.

Aucun callback, SET, recordFact, permission, rôle, unité, UUID, stockage, API, SCI ou TIME-01 modifié. Les assertions antérieures sont intactes. Ni lecture serveur ni certitude n’est promue par le déplacement du message.

## Résultats et disposition de l’Important

Témoins avant correction : **2échecs /9succès**, chacun constate une notice absente options fermées. Après correction : **11/11**. Broad affecté : **398tests /43suites PASS**. TypeScript, check_scope, protocole, OpenSpec strict, budget Ruff et Gitleaks du delta :PASS. Le tier ISOLATED a été complété par le broad des consumers ; aucun full sweep local.

Revue indépendante du diff exact :0Critical,0nouvel Important,0Minor identifié. **L’Important antérieur de notice masquée est corrigé dans les sources actuelles.** Sa livraison gouvernée reste en attente des gates du candidat ; il n’est plus présenté comme un défaut technique encore ouvert. Les reçus antérieurs OPEN restent historiques.

La visibilité du c.notice contrôleur est vérifiée en Jest. Elle n’est pas simulée nativement par une nouvelle instrumentation ou une modification de fixture.

## Preuve native bornée

Même simulateur iOS26.3 et ExpoGo58.0.7 déjà présents ; fenêtre390×844, consumer360, fonte1,0. Galerie synthétique existante, propriétaire3/séance3/série29. Source exécutée attestée : bundle Hermes égal aux octets HTTP,12sources de présentation égales à la sourcemap, dont le consumer corrigé.

Pour la comparaison jointe : ouvrir les options, demander une vérification via le port de fixture READ_ONLY qui rejette avant réseau/stockage, puis fermer les options. Avant : le message disparaît. Après le déplacement exact : le même état local d’échec est conservé, la notice reste visible options fermées ; ouverture/fermeture expose toujours un seul porteur, nativeTag178. Aucun tap de consignation, aucun SET ni fait local créé ; phasePAUSED et statut À déclarer conservés.

Il s’agit d’un **refus synthétique de fixture**, pas d’une panne serveur réelle ou d’un reçu. Le premier observateur avant correction a échoué à sérialiser une structure cyclique : son JSON est conservé comme erreur d’observation, exclu des preuves. L’observateur suivant ne sérialise que les propriétés admises ; les captures, observations UI et sourcemaps étayent le résultat.

La propriété accessibilityLiveRegion=polite ne prouve aucune parole iOS. VoiceOver, TalkBack, focus accessible et recette physique restent UNKNOWN. Aucun nouveau diagnostic des rôles, remount, changement React Native/UIKit ou tentative d’expliquer le SIGSEGV Expo Reload. Sa cause demeure UNKNOWN.

## Identité du code effectivement testé

Parent canonique frais :
`e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e`

**Aucun commit candidat n’existe encore.** Empreinte des48sources code/tests/banc :
`104b45ab470d032d19eac47dfe4085c2173e6ecf7080c6b2ae677a8fcd06c16f`

Empreinte des9chemins DM-01 :
`94503ff1ccfa8e878c14a64d5a6236c3192e609f92d3906d0fe1114f88ee6391`

Bundle natif final :
`4ea3ff5b0a64eaac71da218dc0f195748cd31b4b94ceafa68f0190d2b9ee5588`

Les manifestes individuels, le patch exact, l’acte, les résultats et les deux provenances natives sont joints. Le SHA parent ne vaut pas identité du candidat non committé.

## Gates du candidat Carnet R2 / DM-01

- Construction et intégration locale ciblée :PASS,398tests et TypeScript.
- Visibilité notice :VERIFIED_LOCAL, revue indépendante sans nouveau finding.
- Correctif de libellé Répétitions :accepté par le PO ; conservé.
- Direction DM-01 et pixels admis :acceptation scoped avec réserves conservée. La comparaison de notice ci-jointe expose le dernier delta visible ; aucun jugement supplémentaire n’est inféré.
- Exposition AX après remount :HOLD ; divergence bornée UIKit/exposition observée, cause précise UNKNOWN. Aucune correction spéculative.
- Convergence native I5 :PARTIAL. Les galeries et le clavier iOS observés ne prouvent pas toute la boucle avec contrôleurs réels, Legacy/fallback natifs, Android480 ou les fontes160/200% exactes.
- Renderer Linux épinglé sur le candidat final :NON_EXÉCUTÉ. Les16références futures restent non créées ; baselines V1 inchangées.
- CI protégée du HEAD final :NON_EXÉCUTÉE ; aucun commit UI anticipé pour la déclencher.
- Merge :HOLD sous les portes existantes. Aucune nouvelle autorisation de merge routinière n’est requise lorsque toutes seront effectivement satisfaites.
- iPhone/Android physiques, VoiceOver/TalkBack et compréhension sans assistance :UNKNOWN.
- APK, OTA, OPS, DATA, publication :non autorisés par ce lot.

## Chemin minimal vers merge et recette physique

1. Obtenir une qualification AX indépendante admissible lorsque l’environnement le permet, ou une disposition PO explicite de la réserve. Ne pas répéter les mêmes sondes ni modifier les rôles pour obtenir artificiellement un résultat vert. La lecture VoiceOver physique garde sa gate propre.
2. Terminer les contre-exemples natifs et l’examen visuel final applicables au scope I5, sur le même candidat. Acquérir les preuves du renderer Linux épinglé et n’admettre les références nominatives qu’après leur jugement requis. Aucun nouveau choix artistique.
3. Sur la base fraîche et les mêmes sources : contrôles applicables, revue finale requise, commit/PR et CI protégée du véritable HEAD. GOV-MERGE-01 uniquement après toutes les portes, puis CI canonique et closeout ; aucune fusion d’un incrément incomplet.
4. Recette physique sur un client compatible autorisé dont l’identité exécutée est attestée : retrouver la séance, saisir une série fictive, comprendre son enregistrement, retrouver le même fait, reprendre sans duplication. Mesurer erreurs/hésitations et lecteurs d’écran. Toute distribution nécessaire conserve son autorisation distincte.

**Prochaine opération utile : la qualification AX indépendante admissible et la disposition de cette réserve.** Aucun nouveau GO BUILD notice à solliciter. Ce CR ne transforme ni une propriété UIKit ni398tests en ACCESSIBILITY_ACCEPTED ou PHYSICAL_ACCEPTED.

## Continuité visuelle et source des informations

Croquis Carnet/DM-01 retenu, palette et fenêtres tactiles inchangées. Une information par porteur : les mêmes booléens failedVerify et chaîne c.notice fournissent les mêmes textes ; un seul emplacement de chaque branche. Comparaison avant/après sur le même scénario et la même identité, jointe ci-après. Delta unique demandé : « Vérification échouée avec options fermées : message visible ». Aucun nouveau contenu scientifique ou design system.
