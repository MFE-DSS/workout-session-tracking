# GO BUILD DIRECT MANIPULATION — acte à enregistrer

**PROPOSITION NON SIGNÉE — aucun GO BUILD reçu.**

Référence de l’acte proposé : `CARNET-DM01-GO-BUILD-FINAL-20261215`.

## Formule opérateur proposée

> J’autorise le GO BUILD Direct Manipulation décrit dans cet acte `CARNET-DM01-GO-BUILD-FINAL-20261215`, sur la source non committée et le scope admis DM-01, après revalidation fraîche des empreintes et des leases. J’autorise la réconciliation bornée des neuf chemins ci-dessous, y compris le droit d’édition du seul test compositionContinuity depuis la lease G1-A, en conservant ses sources et preuves. Aucun autre correctif, changement d’autorité ou release n’en découle.

Cette formule n’est pas une décision déjà enregistrée. L’admission du scope reste distincte de l’autorisation d’exécuter.

## Identités exactes vérifiées

- Admission : `CARNET-DM01-ADMISSION-20261215`, DESIGN_ADMITTED / DM01_SCOPE_ADMITTED / BUILD_NOT_AUTHORIZED.
- Canonique distant : `e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e`.
- Branche : `build/carnet-seance-r2-20261215`.
- Candidat Carnet **non committé**, produit+banc : `ea18d524a71a45b22cde04ba43fc856ae6d8ed89c2c3b9d7c66d994780b355ea`. Le SHA canonique est son parent, pas son identité de candidat.
- Contrat nominatif de scope : `4befdd365a2ec1755163385573f6743f3c462b1316587ccfd703523821355a2e` (calcul et contenu dans le reçu joint).
- Les neuf sources avant apply : `b6990cf96c40d9d840d06dad8325d6871bd1378b6ef6d967a338d16d61dcad5a` ; empreintes individuelles dans `02_RECU_ADMISSION_ET_SOURCE.json`.
- BUILD_SCOPE.json admis : `fa25729aeff116c43e838894ec5fddb4a5dc7b0cedc1540d5740d220ac109e58`.
- Plan Superpowers existant : `docs/superpowers/plans/2026-12-15-carnet-direct-manipulation.md` ; SHA-256 `33f6c8f4f3c3b740932f180dd9e432e34cc74ab14c6cb5cf83b3920113bfa79d`.

Les 46 sources déjà gelées et les pins de lecture sont conformes. Aucun code n’a changé depuis les 385 tests passants ; ces résultats restent ceux du candidat antérieur, pas ceux de la manipulation directe non construite.

## Allowlist d’exécution

### Produit — quatre MODIFY

- `clients/mobile/src/ui/experience/ValuePair.tsx`
- `clients/mobile/src/ui/TrainingExecutionScreen.tsx`
- `clients/mobile/src/ui/contextual/ContextualInstrument.tsx`
- `clients/mobile/src/ui/plan/PlanV3ExecutionScreen.tsx`

### Tests — cinq MODIFY

- `clients/mobile/src/ui/experience/ValuePair.test.ts`
- `clients/mobile/src/ui/TrainingExecutionScreen.test.ts`
- `clients/mobile/src/ui/contextual/ContextualInstrument.test.ts`
- `clients/mobile/src/ui/contextual/compositionContinuity.test.ts`
- `clients/mobile/src/ui/plan/planV3RecordTime.test.ts`

Les extensions compositionContinuity et planV3RecordTime sont admises par le PO. Leur apply, la réconciliation documentaire du parent R2 vers 22 produit / 23 tests / 3 banc / 16 références conditionnelles, et les documents nominatifs d’autorisation, scope, pins, leases et preuves sont compris dans le futur GO. Aucun module nouveau, fichier de banc édité, dépendance, token global ou baseline.

## Leases et écrivain unique

Inventaire en lecture seule de 52 worktrees. Les anciens registres épinglés sont inchangés. Les droits R2 de sept chemins restent historiques ; le test RecordTime n’a pas de lease concurrente identifiée dans cet inventaire.

Un seul droit nouveau nécessite une cession explicite au futur apply :

- Chemin : `clients/mobile/src/ui/contextual/compositionContinuity.test.ts`.
- Depuis : `ux-comprehension-01-g1a`.
- Registre source : `/Users/martinfeldmann/auren-review/ux-comprehension-01-build-20261205/openspec/changes/ux-comprehension-01/FILE_LEASES.json`.
- SHA-256 du registre : `f10a79ff8440e57b7da43f2ed3d421e5c11dc7496fb078e3140c41b96447a2c4`.

Le futur GO autorise seulement l’enregistrement borné de cette cession dans le registre du build, après confirmation de l’absence d’écrivain concurrent. Il ne supprime, réinitialise ou modifie aucune copie source G1-A/V2, preuve ou worktree antérieur. En cas d’écrivain réel non libéré : HOLD de ce chemin, aucune prise de contrôle forcée.

Le chantier Important de visibilité de la vérification reste séparé. Il partage ContextualInstrument et son test : un seul écrivain, jamais de patch notice appliqué implicitement. Si son acte est exécuté avant DM-01, réconcilier les nouveaux octets autorisés, les pins et les tests avant tout apply ; divergence matérielle hors scope = HOLD, pas de dérogation.

## Contrat Legacy et input

- Conserver fermeture → commitEdit → retour canonique → enregistrement explicite.
- Enregistrement indisponible pendant la transaction d’édition ; ni onSetValue+onValidate au même clic, ni submit différé, ni ancienne intention rejouée.
- Même ValuePair et mêmes parents contrôlés, port onEndEditing nommé explicitement ; outils locaux sans save port.
- Valeur/unité/espace intérieur dans une cible unique ; lecture seule lorsque l’autorité l’exige. Focus natif stable, sans clé liée à la valeur ou à la fonte.
- Clavier système uniquement ; pas de nouveau native module ou InputAccessoryView deprecated.
- Aucun changement SCI, TIME-01, payload, UUID, permission, API, stockage, contexte admis ou historique.

## Cycle continu autorisable

1. Reconfirmer immédiatement avant apply canonique, neuf sources, 46 pins et leases ; appliquer seulement le scope admis et sa réconciliation documentaire.
2. Exécuter le plan Superpowers existant avec RED→GREEN, parité Legacy/V3, contrôles d’identité/focus, broad affecté, TypeScript, OpenSpec et sécurité.
3. Préserver les rouges et assertions de payload/temps ; qualifier les anciens sélecteurs du test RecordTime sans relâcher sa preuve TIME-01.
4. Effectuer une revue indépendante finale du diff corrigé ; hors scope ou Important non résolu = HOLD.
5. Après BENCH_READY réel, utiliser seulement les cibles natives existantes et autorisées : taps valeur/unité, saisie, champ, fermeture, IME et reflow. Pas de nouveau profil Android, installation d’APK ou autre ressource non autorisée.
6. Produire une seule planche native et la matrice. Fontes exactes 160/200 % seulement si observées ; sinon valeurs réellement constatées, tels 178,6 %, et UNKNOWN pour les preuves absentes.
7. Conserver le SIGSEGV Expo Reload à UNKNOWN, sans qualification causale implicite et sans boucle de Reload. Aucune commande dans le banc READ_ONLY pour produire une preuve artificielle.

Le coût Legacy du geste supplémentaire reste à mesurer en recette ; aucun gain ergonomique présumé. Les captures de conception admises ne sont pas des baselines ni des pixels natifs acceptés.

## Portes qui restent fermées

Aucun commit UI ou baseline avant le jugement PO applicable. Aucun PR, merge ou distribution déduit de l’admission documentaire ou de cette proposition. Les éventuelles étapes de livraison futures restent soumises aux validations humaines, CI protégée et règles GOV-MERGE-01 applicables ; aucun bypass.

Aucun APK, OTA, DATA, pilote, backend QA, déploiement ou release. L’Important notice et le SIGSEGV gardent leurs preuves et décisions indépendantes.

**État actuel : scope admis, source revalidée, GO BUILD attendu ; zéro code exécuté sous DM-01.**
