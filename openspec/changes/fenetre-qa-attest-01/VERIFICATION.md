# Verification — FENETRE-QA-ATTEST-01

1 décembre2026, source0d3f9fd.
- check_scope ISOLATED ; minimum suivi, aucun full sweep local.
- Baseline v2/v3 :143 PASS ; RED nouveau contrat :10FAIL/228PASS (absence v4 et refus de downgrade manquant), conservé hors Git avec empreinte ci-dessous.
- Initial GREEN :3FAIL/235PASS, version de contrat masquée par le dictionnaire HTTPS existant. Variable contract_version séparée ; aucune assertion affaiblie.
- GREEN ciblé :238 PASS. Broad REL03 + hygiène source :752 PASS en91,35s.
- Ruff quatre chemins PASS ; budget260/548 ; protocole et OpenSpec strict PASS.
- Bandit canonique app medium/high PASS. Scan additionnel des deux modules : mêmes4LOW et1MEDIUM B108 qu’au parent exact. B108 désigne le littéral /tmp dans la politique tmpfs fermée, aucun fichier temporaire n’est créé à cet endroit par le collecteur. Contrôle maintenu, pas de suppression ajoutée. Pas de nouvelle vulnérabilité déduite ; S8707 reste distinct/ouvert.
- Gitleaks scope courant PASS ; scan historique pertinent après commit encore à exécuter.
- validate_v3_policy AST identique au parent dans les deux modules. Politiques/fixtures négatives v2/v3 conservées ; v4 rejoue les gardes communs, requêtes/réponses appariées, refus version/tuple/permissions/santé/identité/fraîcheur/HTTPS.
- candidate.json, backend/SCI, client, TIME-01, SQLite, locks, workflow inchangés. Aucun SSH/OVH ou déploiement dans cette tranche.
- Revue indépendante et CI protégée réelle : encore en attente ; aucun succès anticipé.

## Empreintes des preuves locales
- BASELINE.log: `2a33136380e0250c301aa1f2193517bead359246bc8237a459a6a43cf0990653`
- RED.log: `151306915918e71cd51ee7a0b15ac00f20197cb032a92337570fe6819f43f75c`
- GREEN.log: `d92f19101e6517052383e6e8505060767a9e4af3bb126c83ade917ff67b699e4`
- GREEN_FIXED.log: `dc2679c68de8738ae1104cfc23df547f7bbe9c8021bd28b5df7ed34dd4239bf7`
- BROAD.log: `de987a98a24ecbfc455e841f00582bb12822fe1978e801c87f65e473fc1dbfd2`
- SECURITY_BASELINE_COMPARISON.json: `b856e59dec0898d9cb9d3d090ed05dab2ca8869c85b4b351f25fa19c64fed67c`
- GITLEAKS_SCOPE.json: `37517e5f3dc66819f61f5a7bb8ace1921282415f10551d2defa5c3eb0985b570`

## Final après revue
Le finding d’acquisition v3 restée fixe est corrigé. RED additionnel14FAIL/20PASS ; GREEN247PASS, relance indépendante247PASS ; broad final761PASS en83,55s. L’acquisition réelle attest_files est exécutée par le test apparié, et les feuilles FD/digests le sont pour les deux générations. Ordre de politique/reçu fermé ; énumération Docker normalisée sans changer un objet de montage. Revue indépendante favorable avant CI. Minor différé : appel direct avec politiquev4 incomplète peut leverKeyError ; les points d’entrée publics refusent. Aucun bypass ou effet déployé.
- REVIEW_RED.log: `ca39a8f6195ef339d87f15dbe52e612e66272e959a10124c429e7a5eb00a77dd`
- REVIEW_GREEN.log: `496133a9b163487a4e29bfce422b6694063ac29c3226e044651eac10fcc74cf2`
- BROAD_FINAL.log: `039185ef2f53375b53398ded97c7efa0a807bd732b6508a237cd1a37873b4fe3`
- INDEPENDENT_REVIEW_FINAL.md: `dbb9f70a1ffac4bda6a609693885e07442860c7336806d442f1d97365da370db`

## Extension CI autorisée
La CI46637404451 HEAD5ff1e286 a échoué au shard3 : le test historique assimilait01/12 dans la date d’inscription01/12/2026 à un compteur. Même échec reproduit au parent0d sans v4. L’opérateur a autorisé ce seul fichier additionnel.
RED initial4FAIL/30PASS ; GREEN34PASS. La revue a décelé que l’exception slash/année était trop générale : quatre contre-exemples supplémentaires RED4FAIL/8PASS. Correction dans le même test : regex d’origine conservée ; seule une date canonique de décembre dans le champ Inscrit le est retirée de l’analyse. GREEN38PASS, revue technique finale favorable ; sa source et les preuves initiales sont conservées. Aucune horloge/fixture/produit modifié. Les dates hors champ et compteurs12/13 suivis d’année restent refusés. La nouvelle CI et le broad final restent à réconcilier avant merge.

## Final CI amendment local gate
491 tests passent en14 lots séquentiels, tous avec sortie normale0 ; picRSS par lot 1446.2Mio. Les deux essais monoprocessus ayant imprimé487/491PASS puis restant en finalisation GC Python3.14 ont été interrompus143 et ne constituent pas une commandePASS. L’échantillon natif observe Py_FinalizeEx/finalize_modules/gc_collect_main, sans cause produit attribuée. Le périmètre est requalifié par lots bornés, pas par un contournement de fermeture. Aucun patch de runtime ni budgetSCI modifié.
- DATE_AMENDMENT_RED.log: `8da3e8dca5072739a4c300387129061819ea4bce883e39bb542654c0b090171c`
- DATE_REVIEW_RED.log: `88d1bbdc7456a2774c35d6208533b4f08880400ad3bcd06a6d860613f555cf53`
- DATE_REVIEW_GREEN.log: `cda6374601f8af318a0a72d31d3981a41a1ee447a6b3dd5a0a71d20a2ed17f14`
- DATE_COHORT_RESULTS.json: `819f6c6c723a87c21ee5a159ab9252667c76688aff0a0223b0014b7e219ce209`
- INDEPENDENT_REVIEW_DATE_FINAL.md: `935ff773e04ae561105103bc06f8681bcaf0792c59461d9bca0b87f9b09c0b17`
