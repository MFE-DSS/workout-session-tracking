# Carnet R2 / DM-01 — intégration et clôture séquencée

**Code mergé et CI canonique vérifiée ; publication de cette archive et nettoyage encore en attente.** Ce document ne déclare pas CLOSED+CLEANED avant observation des gates de sa propre livraison et préservation des preuves uniques.

## Identités et actes

PR484 : HEAD `f3813dbd85e7e97153e221d7c72fff88e6fed960`, merge commit `42a0da84235557535c563b4734ef844999d96ea6`, base `e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e`. Arbres du HEAD testé et du merge identiques ;51/51empreintes recontrôlées sur le canonique. Source48 `792add3b230fa0c191c01890bef3031510d2f913e94021e345c5ce6fc353132b`, Source49 `9b5f563a6be6db6e134afb9491e0adae32462e63410003297c0235c191486609`, Source50 `d5f632379287dcf294d733494be4f2759ed9225bacfc414023924092127a0ff1`, Source51 `ff2b332149491db9493f733c7df9d0129817bfb13164ff4f674ac3a9a861a87d`. Les50sources antérieures sont inchangées par le correctif REL-03.

Les actes R2, DM-01, notice, I5 et amendement de test REL-03 sont conservés ici, sans requalification rétroactive. Les chemins de change cités par les actes historiques désignent leur emplacement original ; leur racine actuelle est cette archive. Les liens des contrats canoniques sont actualisés, sans modifier les actes signés ni les baselines.

## Vérifications réellement exécutées

- Mobile local :400tests/43suites et TypeScriptPASS. Backend/visuel local :RED3/25→GREEN28, broad83PASS. Amendement REL-03 :RED1→GREEN168pipeline, broad358PASS.
- PR CI49821182375 :9 473tests backendPASS/3SKIP,1 758tests mobiles/157suitesPASS,TypeScript et99contrôles visuelsPASS ; sécurité/lint et attestationPASS. Les quatre checks requis ont réussi sur le HEAD exact avant merge. Pas de revue bloquante ; revues indépendantes finales0Critical/0Important.
- CI canonique49826274178 : **SUCCESS**,11jobs réussis sur42a0da84235557535c563b4734ef844999d96ea6. L’attestation confirme l’arbre déjà testé ; le mode shadow a néanmoins rejoué la suite complète.
- Ancienne CI49814563660 :FAIL conservé. Une attente stricte de source backend devenue obsolète, préexistante dans la base et hors scope, a nécessité le GO opérateur exact. Seule cette constante a été alignée au manifeste déjà admis ; aucune assertion ni non-distribution relâchée. Aucun rerun du rouge.

## Contrat visuel et limites natives

Acte PO ACCEPT_SCOPED du16décembre2026 :14références Linux normales régénérées après acte dans le renderer épinglé,14/14SHA conformes aux images acceptées.90PNG officiels=76historiques inchangés+14Carnet. Les77contrôles historiques comprennent76comparaisonsPNG et la route inconnue ; huit gardes et14comparaisons Carnet portent le total à99. Les deuxfauxLinux200 restent rejetés et archivés ; aucun faux200 admis.

Le banc sépare la cohérence de métadonnées de l’autorité PO : il ne crée ni ne déduit l’autorisation humaine. Le transfert nominatif de visual.spec.ts conserve le sourceV2 `f2b46fb6d59c9c0458bddf0ae35a99be262219a0b5a9722d8b906c28c68cab65` et ses preuves. Les autres sources/worktrees CP4,G1-A,V2 restent préservés.

Fonte native2,143PARTIAL ; identité simultanée de série et focus lecteur d’écranUNKNOWN ; Android/natif480,appareils physiques,VoiceOver,TalkBack et compréhension autonome non qualifiés. Cause précise AX après remountUNKNOWN bornée ; aucune correction UIKit/Fabric spéculative. SIGSEGV ExpoReloadUNKNOWN historique. Important de notice corrigé et accepté localement ; aucune nouvelleDA demandée.

## Sonar et Minor différés

Sonar PR484 : jobscannerSUCCESS, QualityGateERROR réel (`new_code_smells_severity`15>14). SixissuesOPEN/MAJOR/CODE_SMELL dans le garde de test :5S9073(assertions composites),1S5778(invocations dans un test d’exception). API PR :bugs0,vulnérabilités0,couverture92,1%. Résultat consultatif sousGOV-SONAR-01 ; aucune issue fermée ni seuil modifié. Cela ne certifie pas la sécurité globale. Branche canonique : analyse16657a61-6214-4a55-ba3c-76d9fea7daea liée à42a0da8, QualityGateERROR, couverture92,1%,9bugs/9vulnérabilités/806code-smells non résolus. Ce sont les totaux de branche, distincts des6issues de la PR ; aucune qualification globale ni reclassement collectif de cette dette. Les résultats API sont conservés sans changement de statut.

Minor historiques conservés : prose «77baselines» dans troisexceptions de contrat (données effectives et présent reçu exacts), assertionglobale20dansContextualInstrument.test.ts. Aucun nettoyage produit opportuniste.

## Clôture et suite

Archive OpenSpec après merge :9exigences appliquées à la spec canonique mobile/training-experience. Aucun code produit, contrôleur, payload, UUID, permission, stockage, TIME-01, SCI, API, workflow, dépendance ou PNG modifié par cette clôture. Les gates du HEAD documentaire restent obligatoires selon la politique existante.

Avant retrait de nos seuls éléments : vérifier ancestralité, CI applicable, sources et absence de travail unique ; conserver intégralement les preuves privées, reçus et captures hors worktree. Les changements et caches partagés, les autres worktrees et la sourceV2 restent intacts. Le reçu final opérateur portera les identités et résultats de publication/cleanup réellement observés, sans anticipation ici.

La suite produit est la recette physique du parcours Carnet et sa compréhension sans aide, avec qualification des lecteurs d’écran. Une distribution destinée à cette recette relève du workflow de release et de son autorisation distincte. Aucun APK, OTA, DATA, OPS, pilote externe ou release n’est autorisé par cette intégration.
