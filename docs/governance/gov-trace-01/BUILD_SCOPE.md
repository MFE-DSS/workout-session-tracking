# GOV-TRACE-01 — BUILD_SCOPE figé pour décision PO

1er décembre 2026. **PROPOSAL_ACCEPTED_FOR_SCOPE_FREEZE / BUILD_NOT_AUTHORIZED.**

La revue PO reçue en pièce jointe retient cette proposition et demande son gel ; elle interdit explicitement l'implémentation, l'apply et le merge à ce stade. Ce document prépare la décision suivante. Les choix techniques ci-dessous sont proposés par Codex ; ils ne sont pas présentés comme déjà approuvés.

## 1. Baseline, preuve et responsabilités

Canonique distant fetché : `claude/sprint-reporting-fitness-app-V7Qr6`, SHA `041924715a676e2bc20b450e5ac02d5784761cdd`, inchangé depuis GOV-00. [CI 46664147134](https://github.com/MFE-DSS/workout-session-tracking/actions/runs/46664147134) : completed/success, 11 jobs. Le succès de cette CI ne qualifie ni ce futur validateur ni une release installée.

Préparation dans le worktree documentaire isolé `gov00-reconciliation-20261201`. GOV-00, ses quatre livrables et le checkout utilisateur restent conservés. Les empreintes des huit chemins candidats et des 42 autres entrées sont dans [SOURCE_PINS.json](SOURCE_PINS.json). Aucun de ces huit chemins n'est édité pendant cette préparation.

Propriétaires logiques : inventaire/migration mobile pour la carte et son renderer ; gouvernance pour le protocole et SPEC_REGISTRY ; domaine `muscle_observed_load` consulté en lecture seule ; opérateur pour les décisions humaines. Aucun mandat scientifique, DATA ou OPS supplémentaire n'en découle.

**Leases : PROPOSED_NOT_ACQUIRED.** Aucun fichier de lease/ownership dans les onze changes actifs canoniques au relevé. Neuf autres worktrees contiennent cependant des modifications locales de SPEC_REGISTRY ; elles sont préservées, sans les qualifier arbitrairement d'actives ou abandonnées. Les sept autres chemins ne présentent pas de modification locale dans les worktrees présents contrôlés. Il n'existe pas de preuve de verrouillage global contre du travail non publié. Après GO : reconfirmer HEAD, empreintes et claims ; travailler sur une branche de build propre et préparer les seuls hunks du registre, sans reprendre les copies anciennes. Un claim actif chevauchant ces hunks maintient HOLD sur ce fichier jusqu'à réconciliation.

## 2. Brainstorming / options / risques / choix retenu

Une correction textuelle seule ne garde pas les successeurs ; un second registre ou moteur de gouvernance dupliquerait les autorités. Le choix proposé étend la carte existante pour une seule capacité et dérive son état depuis un historique public expurgé de reçus. Il reprend le candidat historique de traçabilité du protocole v1.

Risques principaux : cohérence de SHA confondue avec preuve de déploiement ; chemins d'archives mal résolus ; état de migration confondu avec livraison ; dépendance à des pièces privées ; nouvelle exigence imposée aux 42 entrées. Les règles et tests ci-dessous ferment ces erreurs structurelles, sans prétendre automatiser les jugements SCI/PMF.

## 3. Allowlist exacte du futur delta

| # | Chemin | Opération bornée |
|---|---|---|
| 1 | `openspec/specs/mobile/feature-migration-map/inventory.yaml` | Dans la seule entrée `documented-muscle-exposure`, corriger `native_destination` et ajouter le champ optionnel défini §4. Aucun autre contenu métier modifié. |
| 2 | `openspec/specs/mobile/feature-migration-map/render_inventory.py` | Résolution des références, validation du pilote et dérivation des reçus ; rendu conditionnel du pilote ; API historique `render(inv)` conservée. |
| 3 | `openspec/specs/mobile/feature-migration-map/inventory.md` | Sortie du renderer, jamais rédaction manuelle. Régénération et section dérivée du seul pilote. |
| 4 | `openspec/specs/mobile/feature-migration-map/spec.md` | Uniquement les exigences additives du delta OpenSpec de ce change, synchronisées à l'archive après livraison gouvernée. Aucun remplacement des exigences existantes. |
| 5 | `tests/test_native_feature_migration_map.py` | Tests du contrat optionnel, résolution, dérivation, mutations contrôlées et rétrocompatibilité. Gardes actuelles maintenues. |
| 6 | `docs/strategy/SPEC_REGISTRY.md` | Quatre cibles de liens corrigées, un pointeur vers le rendu dérivé et inscription du change ; aucun nouvel état courant recopié. |
| 7 | `openspec/config.yaml` | Uniquement le rappel de GOV-MERGE-01 : GO permanent conditionnel, merge commit, jamais squash/admin/force-push ; aucun changement de politique. |
| 8 | `docs/pilot/da-readiness-01/TRACE_RECEIPTS.json` | Nouveau paquet de reçus publics expurgés pour cette capacité, selon §5. Aucun reçu privé copié en bloc. |

Les documents de préparation exacts sont ce BUILD_SCOPE, SOURCE_PINS.json et `docs/superpowers/plans/2026-12-01-gov-trace-01.md`. Après un GO distinct seulement, les artefacts du change seront : `openspec/changes/gov-trace-01/.openspec.yaml`, `proposal.md`, `design.md`, `tasks.md`, `BUILD_AUTHORIZATION.json`, `FILE_OWNERSHIP.md`, `specs/mobile/feature-migration-map/spec.md` et le closeout `docs/governance/gov-trace-01/CLOSEOUT.md`. L'archive CLI déplacera les mêmes artefacts sous `openspec/changes/archive/<date-effective>-gov-trace-01/` ; date et résultats seront consignés, sans toucher d'autres archives. Aucune autre extension de chemin autorisée tacitement.

**Effet documentaire à approuver avec ce scope :** le Markdown suivi est déjà périmé, 40 capacités/153 routes, contre 43/173 dans le YAML actuel. Le diff de régénération préexistant est conservé séparément dans le relevé de préparation. Elle répercute des données déjà canoniques, notamment BODY et les entrées ajoutées ; elle ne constitue pas un backfill des 42 entrées. Cette différence est incluse explicitement dans le futur fichier #3. Les valeurs et comportements des 42 restent identiques à leur source actuelle, et non au vieux Markdown.

## 4. Champ optionnel et références

Le champ `status` et ses cinq valeurs existantes restent inchangés. Aucun nouveau champ obligatoire sur les 43 entrées. Seule la capacité pilote reçoit :

```yaml
native_destination: "MISSION → Travail documenté — instrument natif"
traceability:
  schema_version: capability-trace/1.0.0
  references:
    - kind: product
      path: docs/strategy/AUREN_MANIFESTO_V1.md
    - kind: spec
      path: openspec/specs/science/documented-muscular-exposure/spec.md
    - kind: spec
      path: openspec/specs/muscle-resource-instrument/spec.md
    - kind: spec
      path: openspec/specs/mobile/owner-consultation-window/spec.md
    - kind: contract
      path: app/services/muscle_observed_load/contracts.py
      contract_version: muscle-observed-load/1.0.0
    - kind: admission
      path: docs/science/sci-readiness-01/ADMISSION.md
    - kind: change
      path: openspec/changes/archive/2026-11-29-da-readiness-01-instrument/proposal.md
    - kind: source
      path: app/services/muscle_observed_load/projection.py
    - kind: source
      path: clients/mobile/src/ui/muscleWork/MuscleWorkHost.tsx
    - kind: test
      path: tests/test_mobile_muscle_observed_load.py
    - kind: test
      path: clients/mobile/src/sync/muscleObservedLoadConnectedApp.test.ts
  receipts_ref: docs/pilot/da-readiness-01/TRACE_RECEIPTS.json
```

Ce fragment est une proposition inerte, pas du YAML appliqué. `references` contient exclusivement les clés `kind`, `path` et `contract_version` pour le seul type contract ; pas de texte d'exigence dupliqué. `receipts_ref` est un pointeur stable, pas un état courant.

Résolution proposée : chemins POSIX relatifs à la racine du dépôt, indépendants du cwd ; fichier régulier existant à l'intérieur de cette racine, sans symlink dans le chemin. Refuser absolus Unix/Windows, `~`, URI, traversées `..`, encodages `%`, query/fragment et composantes ambiguës. Aucune URL privée, aucun accès réseau du validateur. Les liens web déjà contenus dans les documents cités restent des sources humaines, non téléchargées par cette garde.

Pour `kind=spec`, accepter explicitement les fichiers sous `openspec/specs/…/spec.md`, `openspec/changes/<change>/specs/…/spec.md` et `openspec/changes/archive/YYYY-MM-DD-<change>/specs/…/spec.md`. Pour `kind=change`, accepter proposal/design/tasks des changes actifs ou archives datées. Existence du chemin complet obligatoire ; pas de recherche approximative, fallback actif/archive ou choix du premier homonyme. L'archive reste le contexte du changement ; la spec courante reste le comportement canonique.

## 5. Reçus publics, SHA et états indépendants

Format proposé du paquet #8 : `schema_version=capability-receipts/1.0.0`, `capability_id=documented-muscle-exposure`, `receipts=[…]`. Chaque reçu a exactement : `id`, `axis`, `target`, `state`, `supersedes`, `declared_sha`, `observation`, `authorization_refs`, `reason`. Les clés inconnues sont refusées ; pas de comptes, valeurs de mesures, chemins personnels, environnement, jetons ou prose libre de diagnostic.

- `id` : identifiant local unique, non personnel. `supersedes` : ID du prédécesseur ou null. Même capacité, même axe et même cible logique ; cycle, parent absent, auto-référence ou deux têtes pour un même flux sont des erreurs. Aucun choix selon mtime ou « plus récente » date non qualifiée.
- `declared_sha` : SHA Git complet à 40 caractères, ou null. Il désigne la source revendiquée pour cet objet, pas forcément le HEAD global courant.
- `observation` : null ou objet fermé `{observed_sha, attestation_scope, source_ref, source_sha256}`. SHA observé **par le reçu cité**, portée parmi CODE_MERGE / TEST_RUN / NATIVE_VISUAL / QA_RUNTIME / ANDROID_INSTALL / HUMAN_DECISION, document public existant et empreinte de ses octets. L'origine observée est nommée ; aucune affirmation de nouvelle observation live par CI.
- `authorization_refs` : liste de documents publics `{path, sha256}` portant la décision applicable. Liste vide pour UNKNOWN/HOLD admise ; elle ne crée aucun droit. Ni signature ni consentement ne sont inférés d'une chaîne SHA.
- `reason` : null ou code `NO_APPLICABLE_PUBLIC_EVIDENCE`, `EVIDENCE_DIVERGENCE`, `OPERATOR_HOLD`. Les raisons privées restent hors du paquet.

| Axe | Cible(s) fermée(s) du pilote | États permis |
|---|---|---|
| code | native-consumer | UNKNOWN, HOLD, IMPLEMENTED, MERGED |
| qualification | android-local-scoped | UNKNOWN, HOLD, VERIFIED_SCOPED |
| qa | qa-backend | UNKNOWN, HOLD, OBSERVED_DEPLOYED |
| installation | android-qa | UNKNOWN, HOLD, OBSERVED_INSTALLED |
| authorization | build, pixels, qa-release, data | UNKNOWN, HOLD, RECORDED_SCOPED |

Chaque flux évolue indépendamment par un nouveau reçu ; UNKNOWN/HOLD peut devenir positif avec sa preuve propre, et une preuve périmée peut être remplacée par HOLD. **Aucune propagation** code → QA → installé ou pixels → release/DATA. Aucun unique champ `released` ou état global calculé. Flux absent = UNKNOWN, jamais valeur zéro.

Un état positif exige observation et document concordants : MERGED → CODE_MERGE ; VERIFIED_SCOPED → TEST_RUN ou NATIVE_VISUAL dans sa cible locale ; OBSERVED_DEPLOYED → QA_RUNTIME ; OBSERVED_INSTALLED → ANDROID_INSTALL ; RECORDED_SCOPED → HUMAN_DECISION. Quand une même source est déclarée et attestée pour cet objet, les SHA doivent correspondre. Une preuve portant sur un parent, un autre objet ou seulement la CI n'est pas réinterprétée comme preuve du déploiement.

Un état QA ou installation positif exige aussi une référence d'autorisation de publication applicable et un reçu de la cible exposant son identité effective ; l'empreinte d'un fichier seule ne suffit pas. Le validateur contrôle la structure et les liaisons déclarées ; la revue humaine doit vérifier la portée et l'acte. Il ne refait pas l'attestation REL-03, ne consulte pas le VPS et ne certifie pas la véracité d'une assertion forgée avec un fichier forgé concordant.

**Semis initial admissible :** MERGED à partir du closeout public DA-READINESS-01 (source/merge effectivement cités), qualification limitée Android local à partir des sources/acceptations publiques exactes, pixels acceptés dans leur périmètre. QA reste HOLD faute de reçu public applicable de la nouvelle bascule ; installation UNKNOWN et autorisations qa-release/data HOLD ou UNKNOWN selon les seules pièces publiques disponibles. Aucun nouveau reçu positif QA/installation n'est préparé par anticipation. Si une preuve positive ne peut pas être correctement expurgée et recoupée, conserver UNKNOWN/HOLD.

Les anciens reçus restent append-only dans ce paquet. Ajouter un successeur à ce seul fichier suffit pour faire évoluer le rendu ; aucune troisième copie d'état dans le registre ou le YAML. CI publique = fichiers publics du checkout, sans clé, réseau, stockage privé ni permission spéciale. Le format fermé réduit les erreurs ; Gitleaks/revue restent nécessaires, sans prétendre garantir l'absence de tout secret.

## 6. Diff prévisionnel et rétrocompatibilité

- YAML : le fragment §4 remplace seulement la destination périmée et ajoute `traceability` au pilote. Les 42 autres objets, leur ordre et leurs champs restent inchangés ; empreinte logique agrégée actuelle `caf163cf1042a27153b55796c2b2b1f94a9349a98cb79cf55e059c2defabc35f`.
- Renderer : conserver les lignes des entrées sans trace comme auparavant pour le même YAML d'entrée. Ajouter après le tableau concerné une section dérivée « documented-muscle-exposure », avec références, tête de chaque flux, code livré, qualification limitée, QA HOLD et installation UNKNOWN. Pas de nouvelle logique d'entraînement.
- SPEC_REGISTRY : remplacer les trois préfixes `../../openspec/changes/ux11-contextual-training-instrument/` par `../../openspec/changes/archive/2026-11-24-ux11-contextual-training-instrument/` pour BUILD_SCOPE, COMPARATIVE_SOURCE_CONTRACT et UX_BOARD ; remplacer la seule cible `../../openspec/changes/da09-c-training-memory/proposal.md` par son archive `2026-11-24-da09-c-training-memory/proposal.md`. Ajouter un lien vers la section dérivée, sans reproduire ses valeurs d'état.
- Config : substituer le seul rappel ambigu par « GO MERGE permanent GOV-MERGE-01 dans les périmètres autorisés et sous gates ; commit de merge gardé ; squash, --admin et force-push interdits ; nettoyage borné de ses seuls éléments après vérification ». Le reste du contexte ne change pas.
- Specs : exigences additives pour la trace optionnelle, les références, les états, les reçus et la compatibilité ; aucun retrait de requirement existant.

Preuve future des 42 : comparer leurs objets ordonnés au SOURCE_PINS de départ et les octets hors bloc pilote du YAML ; test de rendu rétrocompatible avec/sans trace sur fixtures ; test de couverture des routes existant conservé. Aucune obligation de trace, d'acte ou de reçu ajoutée aux 42. Ne pas introduire un snapshot permanent qui empêcherait toutes leurs futures évolutions autorisées.

## 7. Tests proposés et niveau de vérification

**Aujourd'hui :** constats RED documentaires reproduits en lecture seule (quatre cibles absentes et destination périmée), dérive du renderer constatée ; aucun nouveau test de code écrit, aucun RED→GREEN du futur validateur revendiqué.

| Groupe | Témoins prévus dans `tests/test_native_feature_migration_map.py` |
|---|---|
| Références | specs courantes, changes actifs, archives datées, deux archives homonymes, cwd distinct ; fichier absent, archive mal datée, chemin privé/absolu/URI/traversée/encodé, lien symbolique refusés |
| Identités / graphes | ID capability doublon (garde existante), ID reçu doublon, parent absent, cycle, auto-référence, croisement axe/cible et bifurcation refusés |
| Provenance | SHA déclaré différent de celui observé, hash source divergent, source absente, SHA abrégé, preuve de parent mal réutilisée et scope CI présenté comme déploiement refusés |
| Gates | publication/installation sans acte et sans preuve de cible refusées ; code MERGED avec QA HOLD / installation UNKNOWN valide ; aucun effet sur l'axe DATA |
| Confidentialité | clés credential/secret/user_data non admises, chemin privé, dépendance à une pièce inaccessible refusés ; mêmes résultats sans réseau ni secrets |
| Compatibilité | entrée sans trace conserve la garde et le rendu existants ; 42 entrées sans backfill ; tableau généré reproductible ; routes complètes toujours contrôlées |
| Mutation / succession | Dans une fixture isolée, changer une seule référence valide vers un fichier absent → erreur `REFERENCE_MISSING` sur cette référence ; restaurer → résultat initial. Ajouter un seul reçu successeur → seul son flux dérivé change, inventaire et registre inchangés |

Tier **prévisionnel mécanique ISOLATED**, obtenu par `check_scope.py --files` sur les huit chemins ; contrôle pratique **shared_code** retenu pour le renderer/guard consommés ensemble. Pas de workflow CI nouveau, pas de tier ci_infra implicite. Reclasser le diff réel au GO ; toute escalade non prévue est rapportée avant élargissement.

Après GO seulement : Ruff sur les deux Python touchés, budget, spec_protocol, tests ciblés `tests/test_native_feature_migration_map.py`, broad ciblé `tests/test_spec_protocol.py tests/test_scope_guard.py`, OpenSpec strict, contrôles sécurité existants et revue indépendante du diff entier. Aucune nouvelle dépendance. Pas de full sweep local systématique ; CI protégée du HEAD exact comme filet de non-régression. Toute nouvelle surface consommée exige adapter explicitement le broad, pas le lancer au hasard.

## 8. Critères d'arrêt et rollback documentaire

STOP sur changement matériel du canonique/pins, claim partagé non réconcilié, nécessité de toucher un neuvième chemin hors documents nommés, preuve privée indispensable à un PASS public, contradiction de contrat, nouveau finding Important non résolu, test/CI obligatoire rouge, impossibilité de conserver les 42 ou besoin d'attestation OPS live. Préserver les témoins et proposer le delta précis ; aucun bypass ni cascade hors scope.

Rollback après future livraison : commit de revert limité aux hunks de ce change, sans reset/force, et conservation des reçus/archives. Le champ optionnel peut être retiré du pilote et le renderer revenir au comportement antérieur ; aucune base, application, source SCI ou donnée historique à migrer. Toute autre modification concurrente du registre/config est conservée. Le retour volontaire aux quatre anciens liens cassés sera explicitement visible dans le revert, sans réécrire leurs archives.

## 9. Gate PO et effet sur le critical path

Les sept critères PO deviennent cumulatifs : chaîne navigable ; destination corrigée sans changer status ; quatre liens résolus ; négatifs et mutation probants ; 42 préservées ; états dérivés distincts ; vérifications et revue passantes sur le vrai HEAD.

Ce paquet est prêt à être examiné pour un **GO BUILD distinct**, pas appliqué. Aucun commit/push/PR/merge de cette préparation. Le futur GO doit nommer ce scope et ses huit chemins. GOV-MERGE-01 ne s'appliquera qu'à ce futur périmètre effectivement autorisé et vérifié ; aucune nouvelle autorisation de merge n'est revendiquée ici.

La reprise OPS après HOLD_NO_CUTOVER reste la priorité produit et sa décision distincte. GOV-TRACE-01 n'ajoute aucun préalable à cette reprise, aucune publication, aucune décision DATA et aucune modification du lecteur SCI, de TIME-01 ou du client mobile.

## Contrôles de cette préparation

Tier réel DOCS ; spec_protocol PASS ; OpenSpec strict 38/38 ; CI du seul canonique 0419247 reconfirmée success. Les huit chemins de delta sont inchangés/absents comme au départ, les 42 payloads sont empreintés et les sources/paquet GOV-00 conservés. Les tests de mutation et le RED→GREEN du futur code sont seulement planifiés, pas exécutés. Aucun apply OpenSpec, commit, push, merge, nouveau workflow ou acte opérationnel.
