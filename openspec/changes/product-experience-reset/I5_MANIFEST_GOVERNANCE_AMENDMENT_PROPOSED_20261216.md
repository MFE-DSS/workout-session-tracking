# I5 — dernier raccordement de gouvernance proposé, non appliqué

16 décembre 2026. Défaut caractérisé après construction de la garde Playwright autorisée.

## Fait établi

Le test existant `tests/test_visual_contract_governance.py` :

- exige que toutes les familles visuelles appartiennent aux17IDs historiques (`LOCKED_IDS`, lignes31–34 et61) ;
- ne collecte que les objets `CONTRACT_FIXTURES` et exige une égalité exacte avec le manifeste (lignes42–43 et64–69).

Les14consumers Carnet sont enregistrés et comparés séparément via `EXPERIENCE_CANDIDATES`. Une future admission humaine de leurs14PNG échouerait donc encore sur ces deux assertions. Les12contrôles actuels passent sans nouvelles baselines ; une projection privée en mémoire, explicitement SYNTHETIC/NOT_A_PO_ACT, a fait refuser ces deux fonctions existantes sur le manifeste étendu. Aucun manifeste ou PNG officiel écrit.

## Extension exacte proposée

**Un seul nouveau chemin : `tests/test_visual_contract_governance.py`.** Aucune nouvelle dépendance, aucun workflow, consumer, fixture produit ou runtime.

1. Préserver toutes les vérifications V1 et l'égalité exacte PNG présents/manifeste/hash.
2. Reconnaître la seule famille `CARNET-R2` exclusivement pour les14IDs normaux nominatifs déjà couverts par `visual.spec.ts` et `EXPERIENCE_CANDIDATES`.
3. Étendre l'égalité de couverture aux seules références Carnet explicitement admises dans le manifeste. Avant acceptation, l'ensemble Carnet admis reste vide ; après admission du lot, il doit correspondre aux14IDs exacts. Aucun wildcard, aucun consumer arbitraire ou faux200.
4. Refuser toute référence normale manquante, dupliquée, inattendue ou associée à une autre famille, toute métadonnée d'acceptation absente/invalide et toute tentative d'admettre les deux anciens200.
5. Garder obligatoire l'admission humaine extérieure au validateur : le test ne valide que la cohérence du reçu/manifeste, jamais une autorisation. Contrôles synthétiques séparés des actes PO.
6. RED→GREEN sur l'état historique sans Carnet et sur une extension synthétique qualifiée, avec négatifs. Préserver l'état actuel76PNG +manifest et77tests Playwright historiques. Revue et checks applicables ; aucun commit avant gates UI.

Cette proposition n'autorise pas elle-même la modification de ce fichier. Le GO du banc limite le nouveau code à `visual.spec.ts` ; aucune relaxation du test backend n'a été appliquée pour contourner sa frontière.

## Décisions à réunir dans le prochain acte PO

- Jugement des14rendus normaux et disposition explicite des réserves natives, sans nouvelle DA.
- Si l'opérateur retient ces références : autorisation du seul raccordement de test décrit ci-dessus, avec maintien des refus et du manifeste d'acceptation.

L'acceptation de pixels reste distincte du build du test et de toute publication. Les14baselines officielles restent absentes tant que leur jugement et leurs conditions de génération ne sont pas satisfaits. Aucun GO MERGE routinier supplémentaire une fois toutes les gates existantes satisfaites.


## Métadonnées de référence après un éventuel jugement PO

Le contrôle existant exige également que chaqueID de baseline soit nommé dans le contrat visuel. Après acceptation seulement, les14IDs et la référence exacte du jugement devront être inscrits dans le manifeste et le contrat visuel selon §5. Ces documents de gouvernance sont déjà dans le scope R2 ; aucune approbation ni inscription anticipée n'est produite ici. Cette étape ne remplace pas l'extension du seul fichier de testbackend proposée ci-dessus.
