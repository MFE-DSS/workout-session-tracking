# État actuel au20 décembre : correctif borné appliqué, Important de revue traité par TDD; jugement de pixels en attente.

Les sections19 sont historiques; leur proposition a été autorisée par le GO du20, consigné dans AUTHORIZATION. Aucun état de revue/pixels/CI/physique n’est déduit.

# L1 - Revue indépendante et disposition

Revue finale indépendante initiale : `/root/l1_final_independent_review`, lecture seule, source15 `40ea47833214b54bb5e0591f1f7d5f9697efe8b568e5172f1dbfb9c99e9f2b37`. Aucun Critical; deux Important de preuve; aucun Minor déclaré. Le candidat courant diffère après l’unique passe de correction de preuve. Il n’est pas réputé avoir été revu à nouveau.

1. Important - vrai formulaire Préférences absent du banc : correction dans `FirstUseJourneyFixture.tsx` et `visual.spec.ts`, déjà autorisés. Même famille de 16 IDs; vraie TrainingPreferencesScreen/Form et editor. Lecture, choix 3, étape priorités, écho enregistré et UNKNOWN exercés par les ports synthétiques. Captures supplémentaires, sans nouvelle référence officielle. Sur simulateur iOS, lecture, changement, sauvegarde synthétique et retour observés; profil V3 demeure à 2, aucune admission V3 déduite de V1.
2. Important - boucle L1 arrêtée avant SET/Journal : nouveau test Root réel, clients et contrôleurs réels, journal SQLite Node en mémoire et SyncEngine réel. DTO HTTP capturés depuis le test canonique `test_actual_inventory2_completed_set_context_and_mixed_readback` : inventory2, évaluation, ACK temporel, START et SET. Les frontières HTTP restent doublées dans Jest. Une seule commande START et un seul PUT SET, mêmes owner/session/se/set/op_id; valeur 17,5 kg affichés et 9 reps. Le test strict reste rouge sur la qualification affichée après relecture. Le défaut est identifié, non corrigé hors scope.

## Cause précise reproduite
`PlanV3JournalScreen.tsx` calcule `actual = currentSetFactV3(state,set)` et en tire le statut. Dans `planV3Workout.ts`, une observation locale `acked` est gardée tant que `set.revision` n’est pas strictement supérieur à `expected_server_revision + 1`. Cas observé : attendu 0, serveur relu 1, local ACK. La copie serveur a les bonnes valeurs et sa révision 1; la projection masque cette lecture derrière le statut local. Les deux états sont dans le même snapshot SQLite réel. Aucun problème de perte, doublon ou décodeur n’est démontré par ce témoin.

## Proposition NON AUTORISÉE - delta minimal
Ajouter seulement deux chemins à l’allowlist :
- `clients/mobile/src/ui/plan/PlanV3JournalScreen.tsx` - présentation distincte du fait serveur relu et du reçu local, sans changement du helper de domaine, contrôleur, store ou mutation.
- `clients/mobile/src/ui/plan/planV3History.test.ts` - contre-exemples ciblés de la présentation du Journal.
Le test Root `connectedApp.test.ts` est déjà autorisé et conserve son assertion stricte.

Avant édition : admettre le delta OpenSpec/BUILD_SCOPE, vérifier pins/leases et l’absence d’écrivain sur ces deux chemins. Évaluer une projection pure locale du Journal à partir du DTO serveur déjà décodé, de son identité, de sa révision et de l’observation effectivement présente. Une seule réception ACK ne suffit jamais. Ne pas modifier currentSetFactV3 ni promouvoir un événement local. Garder les opérations locales et refus dans les sources, et qualifier séparément une correction serveur plus récente. Si ces conditions exigent un changement de domaine, STOP et nouvel amendement précis.

RED/GREEN requis : ACK sans relecture; DTO relu cohérent en révision 1; DTO absent/incomplet; mauvaise identité/contexte; révision insuffisante; correction serveur ultérieure; refus/UNKNOWN; machine/PER_IMPLEMENT; aucune commande ni mutation sur navigation/lecture. Même test Root, aucun assouplissement d’assertion. Broad affecté, TypeScript, contrôle de scope, revue exacte et nouveaux pixels Journal avant toute livraison.

## Réserves de revue
La lecture statique ne certifie pas pixels, focus natif, reflow, parole AX ou compréhension physique. Les tests et captures disponibles restent bornés à leur environnement. La première revue n’accorde aucune acceptation PO et ne clôt pas l’Important de relecture. Pas de second cycle spéculatif AX.


## Acte proposé - NON AUTORISÉ / NON APPLIQUÉ
« J’autorise l’amendement L1-JOURNAL-READBACK : ajouter exclusivement PlanV3JournalScreen.tsx et planV3History.test.ts au scope, pour distinguer l’observation serveur réellement relue du reçu local, avec le test Root déjà admis. Reconfirmer le canonique, les leases et les empreintes avant modification. Aucun changement de contrôleur, helper de domaine, stockage, API, SCI, TIME-01, unité ou permission. Préserver les refus et UNKNOWN, obtenir les contre-exemples RED/GREEN et une revue exacte; les pixels, le merge et l’installation conservent leurs gates applicables. »

Pins de départ des deux nouveaux chemins :
- PlanV3JournalScreen.tsx : `1b9d30e8794c42c33492933087cf55f87a302968dc501ac1f0549a5423634ca4`
- planV3History.test.ts : `b19449ba14e95b201ac1fd12ba6b865be3e056c8a33a3e92302e5a7c55d46c22`

Cette formule est une proposition à décider, jamais un acte opérateur déduit du présent document.


## Revue amendement du 20 décembre - disposition finale
Reviewer indépendant `l1_journal_final_review_20261220`, source17 ce3c4faccfcac63feebd0caadbf9ba7a3b3d214c7fd9147099b4721227a948de. Aucun Critical, un Important, aucun Minor établi. Aucun autre défaut statique dans le delta L1 initial. La revue ne qualifie pas les pixels, le focus natif/AX, la compréhension physique, l’installation ou la CI.

Important : la sortie anticipée lorsque le helper partagé sélectionnait déjà `server` contournait les gardes de la nouvelle projection à une révision ultérieure. Deux nouveaux témoins RED (setting null / équipement étranger à révision2), puis correction dans PlanV3JournalScreen seulement : chaque ACK local conservé passe les mêmes gardes, indépendamment du choix du helper partagé; faute de preuve, le Journal conserve la lecture ACK locale. Aucun changement de currentSetFactV3, de stockage ou d’opération. GREEN du broad 219/219,14suites. Une seule passe de correction, sans seconde revue prétendue; les tests et empreintes portent le candidat corrigé.

Les dispositions des deux anciens Important du 19 décembre restent historiques. Le défaut de relecture initial est corrigé sous l’acte du20; il n’est pas reclassé rétroactivement comme succès. Les refus et preuves RED restent conservés.


## Revue finale explicitement demandée par le PO - source17 corrigé
Agent indépendant `l1_po_final_corrected_source17`, sur les17 fichiers effectifs et manifest final `4e717f7d560b965461e689c01cbaf917e4476cd2d7b6954f450c4e1e8d1ed8b9` (base81450c0). Aucun Critical, Important ou Minor établi. Le reviewer confirme statiquement la résolution de l’Important précédent sur toutes les révisions d’un ACK conservé et les gardes auth/journal/contrôleur/ticket/propriétaire dans la racine. Aucune édition ni nouvelle exécution des219 tests par ce reviewer; les preuves précédentes restent sur les mêmes octets. Pixels PO, AX/focus natifs, parcours physique, identité du futur binaire iPhone et CI exacte restent des gates distinctes non qualifiées par la revue.


## Admission des références et disposition finale locale
Aucun octet des17 sources n’a changé depuis la revue indépendante corrigée. Les16 PNG effectivement enregistrés correspondent aux SHA des candidats fonctionnels admis; la génération initiale avec bruit de bordure reste archivée, la tolérance canonique inchangée.120 comparaisons complètes,47 gardes et219 tests mobiles PASS. Les métadonnées n’accordent ni une autorité scientifique, ni une acceptation physique. Aucun finding bloquant restant connu localement.


## CI réelle initiale rouge et correction de compatibilité du retour
PR486, HEAD99211be13186574ccf7c6e06168f444c107703ec, run50613979757 : stepJest mobile1FAIL/1806PASS (158suites), TypeScriptPASS; `calibrationLayout.test.ts` échoue avant son assertion sur le contrôle absent `account-back`. Rouge reproduit localement1FAIL/23PASS. La composition ExperienceScreen avait conservé le bouton et son callback Retour mais omis cet identifiant canonique. Correction minimale dans PlanV3FirstUseScreen.tsx déjà allowlist : restauration du seul testID. Aucun test/assertion, contrôle de réponse tardive, style, autorité ou commande modifié.116/116 ciblés (calibration+firstUse+Root), TypeScriptPASS. Aucun rerun automatique du rouge.

Revue indépendante du delta corrigé et de sa continuité :0Critical/0Important/0Minor établi. Manifest17 courant `8895da45bf8275e054e29ced13bf6ec8a287c320c499e3229dfb8b0858b0adb6` (JSON compact trié de la liste path/SHA). En retirant le seul testID, les octets du composant reviennent exactement à ceux de la revue/pixels source17 admis. Action transmet cet identifiant sans modification visuelle, label, callback ou permission. Les captures natives demeurent celles du source17 précédent cet identifiant; aucune nouvelle recette native/physique n’est déduite. La CI corrigée et la qualification du futur binaire iPhone restent à constater.


## Revue indépendante du closeout conditionnel
Aucun Critical/Important/Minor établi. Archive originale intègre, cinq exigences normatives byte-identiques au delta;17sources et107fichiers baselines/manifeste inchangés. Statuts/coches n’anticipent ni CI canonique, ni intégration du closeout, ni nettoyage, ni physique.88gardes PASS rapportés, non relancés par le reviewer. Les gates GitHub exactes restent à vérifier avant merge.
