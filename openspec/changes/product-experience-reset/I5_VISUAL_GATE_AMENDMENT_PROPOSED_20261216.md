# I5 — amendement du banc visuel proposé, non appliqué

16 décembre 2026. Aucun nouveau choix artistique. Aucun GO implicite.

## Défauts effectivement établis

1. Les deux candidats `experience-entry-editing-360-200` et `experience-journal-480-200` sont identiques aux rendus normaux (SHA-256 PNG et styles 44/28 px). `fontScale` est produit mais non consommé. React Native Web 0.21.4 impose fontScale=1 et refuse Dimensions.set dans le navigateur. Les deux images ne sont pas admissibles.
2. `visual-contract/visual.spec.ts` ne compare que CONTRACT_FIXTURES. Les nouveaux EXPERIENCE_CANDIDATES ne sont ni comparés ni préparés par cette suite. Ajouter leurs PNG ne les protégerait pas.

## Décision unique proposée

Autoriser le seul chemin additionnel `clients/mobile/visual-contract/visual.spec.ts` et admettre une répartition explicite des preuves : **14 références Linux normales conditionnelles + deux dossiers natifs de grande fonte distincts**, au lieu de deux faux témoins Linux 200 %. Les anciens chemins -200 restent archivés comme NOT_ADMITTED ; aucune baseline historique n'est supprimée ni réécrite. Ce changement nécessite l'amendement explicite de BUILD_SCOPE/json, du plan I5 et du delta de spec avant synchronisation canonique. Sans cet acte, conserver HOLD des deux références.

Les trois chemins de banc déjà admis restent les seuls consumers de scénarios. Ils peuvent signaler explicitement qu'une demande de fonte200 n'est pas qualifiée sur web ; ils ne simulent ni IME ni Dynamic Type. Aucun nouvel éditeur, injection de Dimensions, patch de dépendance, token global ou changement de workflow. La correction/qualification ne peut pas être présentée comme de la recette native.

## Delta de test exact à construire après autorisation

- Garder les 77 tests V1 inchangés.
- Ajouter une liste nominative des14 IDs normaux déjà présents dans EXPERIENCE_CANDIDATES ; refuser un ID inattendu ou une divergence de liste.
- Pour chacun : ouvrir son URL, attendre `contract-experience-candidate`, charger les fontes, puis comparer sa référence explicitement acceptée.
- Pour Editing : tap charge, saisir17,5 ; tap répétitions, saisir9 ; revenir charge ; vérifier valeurs, champ actif et unité avant screenshot. Aucun submit/verify/continue.
- Ne jamais comparer les deux variantes -200 contre un rendu normal ni déclarer un PASS grande fonte depuis un nom d'ID.
- N'écrire les14 nouvelles baselines et leurs entrées de manifeste qu'après jugement PO des pixels applicables et production dans le renderer épinglé. Une baseline absente avant admission reste un refus, pas un skip masqué.

## Qualification native conservée séparément

Les observations iOS disponibles sont1,0/1,786/2,143, consumer360 dans une fenêtre390, clavier système réel. Elles ne sont pas renommées160/200 exacts. À2,143 le haut du libellé Charge sort du cadre pendant l'édition ; valeur/unité/action sont visibles et le scroll permet de retrouver les champs sans perdre17,5/9. Identité de série simultanément visible et retour focus lecteur d'écran restent à qualifier.

480 natif, Android, appareils physiques et VoiceOver/TalkBack restent UNKNOWN dans cette campagne. Cette répartition ne les promeut pas et ne diminue aucune exigence native de la spec. Si ces preuves sont obligatoires avant commit selon la gate finale, maintenir leur HOLD.

## RED / GREEN et livraison

RED : nouveau consumer non couvert, Editing sans saisie, faux200, baseline absente/refusée. GREEN uniquement avec références nommément admises, préparations déterministes et contre-exemples refusés. Broad visuel ciblé puis revue/CI du HEAD réel. Aucun commit pour lancer une CI avant acceptation visuelle. GOV-MERGE-01 reste conditionnel aux gates, sans nouveau GO MERGE routinier.

Cet amendement ne vaut ni acceptation des pixels, ni clôture AX, ni publication, APK, OTA, DATA ou OPS.
