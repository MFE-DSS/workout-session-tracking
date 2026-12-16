# AUREN - DM-01 - décision native à examiner

Acte `CARNET-DM01-GO-BUILD-FINAL-20261215` appliqué dans le worktree Carnet R2. **BUILD vérifié ; NATIF PARTIEL ; PIXELS PENDING ; INTÉGRATION HOLD.** Aucun commit UI, PR, CI protégée, merge ni baseline créé. Aucune publication.

## Résultat concret

La valeur, son unité et l'intérieur de sa fenêtre sont une seule cible. Tap direct, vrai clavier iOS, focus contrasté et valeurs contrôlées ; les textes visibles Saisir/Modifier/Terminer sont supprimés de l'instrument. Les outils Annuler et Masquer le clavier sont extérieurs au bloc. La commande métier garde sa permission.

Legacy conserve la séquence fermeture - commitEdit - écho canonique - nouveau geste explicite. Le témoin rouge a démontré la réactivation prématurée après fermeture ; le candidat refuse désormais l'enregistrement pendant l'édition et jusqu'au retour des deux valeurs attendues. Aucun onValidate différé. Un écho acquis libère le suivi local pour ne pas bloquer les ajustements canoniques ultérieurs.

## Identité exacte

Parent canonique frais : `e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e`. Ce SHA n'est pas celui d'un candidat committé : **le candidat est non committé**.

Empreinte des9sources DM : `2c6b3838064c1ada3ca73638cb7f693eb0c472575830eb6d299b1954fddfbd34`.
Empreinte des48sources code/tests/banc : `5669608eff08121457947f889ff162ba8c141cc9a244afe5d49d1e24763f37f2`.
Bundle Hermes exécuté : `afa18e71e3a8d809f4b91454f7d26bdfef5b9cd1e7f50ef4af05a3967b5d22b5`. Octets natifs = bundle HTTP ;12sources de présentation attestées par sourcemap, dont les4produits DM. Les39autres sources du manifeste sont inchangées. Aucun contrôleur, SCI, TIME-01, payload, API ou stockage changé.

## Tests et revue

- Broad affecté : **43suites /395tests PASS** ; TypeScript PASS.
- check_scope ISOLATED ; broad ciblé appliqué, aucun full sweep local.
- OpenSpec strict, protocole, budget Ruff260/548 et Gitleaks des9sources : PASS.
- Témoins rouges conservés : baseline22PASS/2FAIL (anciens sélecteurs RecordTime),3FAIL ValuePair, écho Legacy prématuré, suivi d'écho restant après ajustement. Les assertions littérales RecordTime set13/17.5/9/2026-11-22T12:00:15Z/estimated false et true sont inchangées.
- Revue indépendante fraîche :0Critical,0nouvel Important DM. Important préexistant toujours OPEN : échec de vérification/notice caché dans les options repliées de ContextualInstrument. Son patch séparé n'est pas appliqué. Minor historique d'assertion globale20 conservé.

## Campagne native réellement effectuée

Simulateur iOS26.3, ExpoGo58.0.7 déjà installé ; application reliée au Metro de ce worktree. Fenêtre390×844, conteneur de review360dp. Fontes réelles1,0 et1,786 ; **pas160/200% exacts**. Préflight disque environ28Gio et mémoire libre46% ; réactivité observée sur ouverture, taps, clavier et scroll. Aucun nettoyage, profil Android ou installation.

Même exemple synthétique : propriétaire3/séance3/exercice15/série29, index1/2,17,5kg affichés ×9. Ready/Editing sont reconstruits avant S1 ; Pending est une reconstruction locale ; Confirmed lit le fait archivé inchangé. Ce ne sont pas quatre étapes d'une commande réelle. Galerie READ_ONLY : aucun bouton de consignation/vérification/continuation n'a été exécuté pour fabriquer un résultat.

Observations : tap unité ouvre charge ;17,5 via AX.setValue ;9 via touche du clavier système ; changement de champ et fermeture conservent les valeurs ; retour1,786→1,0 conserve la saisie ; défilement natif masque le clavier sans sauvegarde implicite ; nouvelle édition18,25 puis Annuler revient au snapshot vide. Pending et Confirmed ne s'ouvrent pas en édition au tap. Les fenêtres et le même objet de série restent montés ; le test vérifie l'identité de l'input lors du reflow.

À1,786 : champ load y55..262,5, unité dans sa fenêtre ; action y294..407,3 ; outil clavier48×48 y423,7..471,7 ; clavier commence y488. L'autre champ est atteignable par scroll et tap. Une position de scroll ne montre pas simultanément tout l'écran : aucune promesse de visibilité constante du titre.

## Réserves sans promotion

- Native : Legacy/fallback non montés dans cette campagne ; leur construction et parité sont testées, pas leur clavier natif. Android480, iPhone/Android physiques, VoiceOver/TalkBack et compréhension sans aide : UNKNOWN.
- Accessibilité : Pending expose les lectures comme texte. Après transition vers Confirmed, l'arbre AX expose la charge comme bouton désactivé et le statut comme bouton malgré les rôles texte du code. Tap sans édition. Cause non attribuée ; la conformité des rôles et la parole restent non qualifiées. Le champ actif répétitions expose aussi le libellé répété « Répétitions, répétitions ».
- Galerie : callback Journal NOOP, donc navigation native réelle série→journal non prouvée ici. Pas de nouvelle campagne métier de persistance/offline. Les résultats385/385 et témoins précédents restent historiques.
- Reload Expo SIGSEGV demeure UNKNOWN. Une ouverture froide réussie ne le qualifie pas. Les séries44/58 UNKNOWN ne sont pas rejouées.
- Important de visibilité séparé toujours bloquant pour intégration. Aucun succès DM ne le clôture.

## Croquis validé avant code

Direction unique admise le15décembre : manipulation directe dans Carnet, fenêtres et clavier natif, commande extérieure. Aucune nouvelle palette, composant partagé LOCKED ou baseline modifiée.

## Une information, un porteur

Charge/répétitions viennent des drafts contrôlés ou du fait reçu ; unité de la sémantique actuelle ; état et commande du consumer/controller existant ; référence historique distincte ; identité et provenance inchangées. Une unité affichée dans la fenêtre charge, sans instruction répétée. La source des quatre états et chaque capture sont explicites dans04_PROVENANCE.json.

## Comparaison avec la référence

01_PLANCHE_NATIVE.pdf juxtapose l'archive R2 avant DM et cinq captures du code courant. Même exemple17,5×9, même série1/2, même consumer ; la fonte et le clavier sont légendés. Les originaux ne sont ni retouchés ni des maquettes. Les timestamps OS diffèrent et ne sont pas des heures métier. La bande blanche à droite provient du conteneur360 dans une fenêtre390, pas d'une qualification plein écran.

## Delta unique et Brainstorming / Options / Risques / Choix retenu

Demande PO : « Un tap direct sur une valeur modifiable active l'édition native ; aucun bouton Modifier séparé. » Plan admis réutilisé : un seul éditeur contrôlé, un port de fin explicite, outils locaux sans save. Options rejetées : nouveaux keypad/store, blur-submit et enregistrement combiné à commitEdit. Risques contrôlés : perte de focus, unité hors cible, faux geste readonly, Legacy soumis avec ancien draft. Coût Legacy du geste supplémentaire reste à mesurer en recette.

## Décision utile suivante

**Examiner les pixels DM-01 de la planche unique.** Aucune nouvelle autorisation de build routinière n'est requise pour ce lot exécuté. L'Important de visibilité et les réserves d'accessibilité restent distincts ; aucune livraison n'est prête tant que les gates applicables restent ouvertes. Aucun verdict PHYSICAL_ACCEPTED ni succès PMF.
