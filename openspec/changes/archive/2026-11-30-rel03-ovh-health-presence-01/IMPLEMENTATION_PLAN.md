# Health presence correction — implementation plan

> Inline execution with superpowers:executing-plans; final independent review under requesting-code-review.

**Goal:** conserver null quand Docker omet Health.
**Architecture:** modifier seulement la condition du template Go v3 ; maintenir le reste des gardes.
**Tech Stack:** Python stdlib, Docker Go templates, pytest existants.
**Spec:** specs/release/qa-observer-health-presence/spec.md.

## Contraintes et revue
Deux chemins produit/tests déjà autorisés. Aucun changement distant. Vérifier clé absente, statut présent, v2 inchangé, pas de logs/env bruts, refus conservés. Pas de full sweep local ; CI protégée globale.

## Tâche unique
- [ ] Modifier l’assertion de projection du test de collect pour exiger le branchement index.
- [ ] check_scope puis ciblé RED avec code initial ; conserver erreur et compte.
- [ ] Remplacer uniquement la condition v3 dans le collecteur.
- [ ] Ciblé GREEN, broad release, contrôles applicables et replay du vrai template sur Docker QA en lecture seule.
- [ ] Revue indépendante du diff, CI exacte, merge, closeout et reçu proposant le nouveau hash sans l’installer.
