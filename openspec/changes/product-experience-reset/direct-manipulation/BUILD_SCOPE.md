# BUILD_SCOPE proposé — Direct Manipulation

**BUILD_NOT_AUTHORIZED.** L’acte courant autorise la conception et ce scope, pas son application. Ce delta reste un amendement du Carnet R2, pas un deuxième design system ni une PR imposée supplémentaire.

## Allowlist proposée

Produit, 4 MODIFY :

- clients/mobile/src/ui/experience/ValuePair.tsx
- clients/mobile/src/ui/TrainingExecutionScreen.tsx
- clients/mobile/src/ui/contextual/ContextualInstrument.tsx
- clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx

Tests, 5 MODIFY :

- clients/mobile/src/ui/experience/ValuePair.test.ts
- clients/mobile/src/ui/TrainingExecutionScreen.test.ts
- clients/mobile/src/ui/contextual/ContextualInstrument.test.ts
- clients/mobile/src/ui/contextual/compositionContinuity.test.ts
- clients/mobile/src/ui/plan/planV3RecordTime.test.ts

Les deux derniers sont des extensions **proposées** de l’allowlist R2 ; aucune modification anticipée. Aucun module nouveau, fichier de banc, asset produit, dépendance ou baseline. InputEditingTools demeure dans ValuePair.tsx. Les 46 sources gelées restent inchangées durant la préparation.

## Lectures protégées

ExperienceScreen/FieldVisibilityContext, Action, ReceiptStatus, tokens, fixtures, contrôleurs FirstUseV3, journal SQLite, domaines Legacy/V3, connectedApp.test.ts, TIME-01, SCI et 77 baselines V1. La liste épinglée exacte est dans SOURCE_PINS.json. Aucun élargissement de contextTarget, aucun writer ou API.

## Base et dépendance réelle

Canonique distant frais e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e. Le consumer à raffiner est le candidat Carnet non committé ea18d524a71a45b22cde04ba43fc856ae6d8ed89c2c3b9d7c66d994780b355ea, pas le seul parent canonique. Il faut préserver puis vérifier ce patch de présentation avant le futur build ; ne pas le reconstruire depuis une branche ancienne.

Les leases R2 restent détenues par ce scope historique. Aucune nouvelle lease de code ni transfert dans cette préparation. Avant apply futur : revalider parent, source hashes et propriétaires ; transférer seulement les quatre edit rights nécessaires et les cinq tests admis. Toute divergence matérielle conserve HOLD.

L’Important de notice possède sa proposition séparée. Il touche les mêmes deux chemins contextual : aucun écrivain concurrent ; si son acte est accordé avant ce build, rebaser les pins documentaires sur ces octets exacts et préserver les deux deltas. Aucun GO sur la manipulation directe n’autorise tacitement la notice, ni inversement.

## Déverrouillage local proposé DM-01

Remplace les affordances visibles et les fenêtres interactives du seul ValuePair pour les trois consumers nommés, ainsi que leurs outils d’édition. Tokens conservés ; primitives globales historiques, V1/V2 et baselines inchangées. Aucun amendement canonique appliqué ici. L’admission du scope puis un GO BUILD explicite sont distincts.

## Gates

- Construction : RED→GREEN réel, TypeScript, parité handlers et refus ; conserver les rouges préexistants, notamment les anciens sélecteurs de RecordTime si reproduits.
- Vérification native : banc réactif et ressources positives, code exécuté attesté, clavier système, taps valeur/unité, fonte réelle, scroll et focus ; preuves indisponibles UNKNOWN.
- Pixels : jugement PO sur le nouveau consumer exact ; aucun baseline anticipé.
- Intégration : check_scope, broad affecté, protocole/OpenSpec/sécurité et revue indépendante. Le vert 385/385 est historique conservé, pas celui de l’UI non construite.
- Physique : iPhone/Android et lecteurs d’écran séparés, compréhension sans assistance UNKNOWN tant que non observée.
- Livraison : aucun commit UI, merge ou release dans cet acte ; gates futures et autorisations applicables distinctes.

## Stops

Un champ non supporté, un changement de payload/permission/temps, un besoin de store d’édition, de submit différé, de primitive partagée, de native dependency ou de code hors allowlist exige son delta exact. Ne pas faire passer l’amélioration graphique pour une correction du SIGSEGV de Reload.


## Admission opérateur — 15 décembre 2026

DESIGN_ADMITTED / DM01_SCOPE_ADMITTED / BUILD_NOT_AUTHORIZED. Les quatre chemins produit et les cinq tests sont admis, ainsi que DM-01 local et le coût Legacy fermeture→commitEdit→retour canonique→enregistrement explicite. La liste proposée ci-dessus devient la liste admise pour une future décision de build ; aucune modification de code, de lease ou de baseline dans cette admission. Le parent allowlist ne sera réconcilié qu’à l’apply autorisé.

Les52worktrees ont été inventoriés en lecture seule. Registres historiques inchangés ; un transfert futur supplémentaire est requis pour compositionContinuity.test.ts depuis ux-comprehension-01-g1a, explicitement inclus dans l’acte GO BUILD proposé. Aucun transfert effectué, aucun droit exclusif futur inféré. La garde de writer unique sur ContextualInstrument et son test reste obligatoire.
