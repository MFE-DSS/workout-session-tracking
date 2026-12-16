# AUREN - DM-01 - diagnostic AX et disposition d’intégration

16 décembre 2026. **ACCESSIBILITY_HOLD / INTEGRATION_HOLD.** L’acceptation visuelle avec réserves du PO reste attachée au candidat du15décembre. Aucun commit UI, PR, CI protégée, merge, baseline, APK, OTA ou release effectué.

## Résultat des deux anomalies

**Rôles Confirmed : frontière localisée, cause précise UNKNOWN.** À ouverture froide, la charge, les répétitions et le statut Confirmed sont exposés comme texte. Après transitions de galerie, l’exposition AX diverge : Ready charge annoncée texte au lieu de bouton ; Pending/Confirmed valeurs exposées en boutons désactivés ; après une autre transition, statut Draft exposé bouton. Le statut Confirmed bouton historique n’a pas été reproduit aujourd’hui dans ce même état ; sa preuve historique est conservée.

La comparaison porte sur le même code et les mêmes identités synthétiques : props hôtes React/Fabric, puis vrais UIView UIKit lus au débogueur. Warm Ready : charge trait1 Button. Warm Confirmed : valeurs traits320 StaticText+NotEnabled, statut64 StaticText ; aucun handler d’édition sur les lectures. Final Draft : statut64 StaticText, charge et répétitions1 Button. Pourtant l’exposition AX décrit certains de ces objets autrement. Des adresses UIView sont réutilisées avec des tags différents ; les traits UIKit sont bien mis à jour.

Ce résultat localise l’écart au-delà des traits de la vue UIKit, dans la chaîne iOS/Simulator/exposition AX observée. **Il ne distingue pas encore un cache système, le pont Simulator ou l’outil AX.** Il ne prouve ni un défaut produit de rôle ni l’absence d’un défaut rencontré par VoiceOver. Aucun rôle supplémentaire, remount forcé, notification artificielle ou correction cosmétique n’a été ajouté pour faire disparaître le symptôme.

Une lecture indépendante par l’Accessibility Inspector Apple5.0 déjà installé a été tentée. Le simulateur n’a pas pu être sélectionné via l’outil, puis celui-ci a rendu `noWindowsAvailable (-10005)`. Aucune lecture indépendante acquise, installation ni permission supplémentaire accordée. Cette branche reste UNKNOWN.

**Libellé répété : CAUSE_IDENTIFIED et correctif vérifié.** L’input répétitions concaténait le libellé Répétitions et l’unité répétitions. Le test ajouté a réellement donné1FAIL/9PASS sur la chaîne exacte. Une seule prop accessible dans ValuePair est corrigée : répétitions annonce Répétitions ; charge conserve Charge, kg affichés. Aucun texte visible, token, contour, geste, unité métier ou autorité changé.

## Autorisation et source

Le correctif libellé utilise le GO existant `CARNET-DM01-GO-BUILD-FINAL-20261215`, qui couvre ValuePair.tsx et son test ainsi que les régressions accessibles. La revue PO du16décembre demande cette correction et permet les actions déjà autorisées. Aucun nouveau scope de build ni autorisation sur ReceiptStatus ou un module natif n’est inféré.

Deux chemins seulement diffèrent de la source visuellement admise :
- clients/mobile/src/ui/experience/ValuePair.tsx : une prop accessible.
- clients/mobile/src/ui/experience/ValuePair.test.ts : un témoin supplémentaire ; assertions antérieures inchangées.

Parent canonique frais inchangé :
`e86fe29547e9ac9ac7b84c54a1a86bde0ca4d78e`

Empreinte DM9 acceptée, conservée comme historique :
`2c6b3838064c1ada3ca73638cb7f693eb0c472575830eb6d299b1954fddfbd34`

Nouvelle empreinte DM9 non committée :
`3fa95191d3fa5c631293c4894720a2116f37c4c638813af822930f52104a54db`

Empreinte des48sources actuelles :
`7d78246fe395f36e2e1c98895d44ee460b75c658fcd852d84125750ee0f0a289`

Bundle Hermes final exécuté :
`829019f4a21fdc27879f0a34741da8804adfc0e6c0fd05b2a8aee67e1ec141bb`

Octets natifs=HTTP ;12sources de présentation égales à la sourcemap, dont les4produits DM.46autres sources du manifeste48 inchangées. Aucun SHA parent n’est présenté comme un commit candidat. Les trois leases externes sont inchangées ; observation bornée des cwd :0dans les worktrees concurrents, sans prétendre prouver l’absence de tout écrivain.

## Observations natives, focus et absence de commande

Simulateur existant AUREN-BODY01-FINAL-20261111, iOS26.3, ExpoGo58.0.7, React Native natif0.88.0. Fenêtre390×844, conteneur360, fonte1,0 pour cette campagne. Préflight environ24Gio et38%mémoire libre. Aucune nouvelle campagne Android, fonte160/200 ou physique.

Même propriétaire3/séance3/exercice15/série29/binding canonique. Les transitions natives sont des remounts des scènes READ_ONLY déjà admises, pas le cycle réel d’une commande livrée au serveur. Pending/Confirmed représentent les mêmes faits synthétiques archivés ; aucun nouveau SET/START/FINISH ni bouton de vérification/continuation exécuté. Tap readonly Pending : aucun changement, aucun clavier. Les suites de transition contrôlée et d’intégrité sont préservées dans le broad ; elles ne deviennent pas une recette native du transport.

Sur le candidat corrigé, tap répétitions puis touche système9 : l’AX expose Répétitions une fois, valeur9. Le port natif de focus confirme inputTag822 et isFocused=true. Après Masquer le clavier : input retiré, focus de saisie null, brouillon9 conservé. Aucun enregistrement. **Le retour du focus accessible, la navigation et la parole VoiceOver/TalkBack restent UNKNOWN.** Un premier observateur cherchait un champ privé inexistant et donnait null ; cette mesure invalide est conservée et remplacée par FINAL_EDITING_FOCUS.json, sans promotion rétroactive.

Trois lectures LLDB bornées ont inspecté uniquement les vues identifiées. Chaque session confirme `process detach`. Le débogueur suspend brièvement l’application : aucune conclusion de latence tirée de ces observations. Aucun Reload Expo explicite ; son SIGSEGV historique reste UNKNOWN. Les séries44/58 ne sont pas rejouées.

## Tests, contrôles et revue

RED libellé :1FAIL/9PASS. GREEN :10/10. Broad ciblé :43suites,396tests PASS. TypeScript PASS. check_scope ISOLATED, broad ciblé appliqué, pas de full sweep. Protocole, OpenSpec strict, budget Ruff et Gitleaks du delta :PASS. Les395tests du15décembre restent un résultat historique, pas une nouvelle preuve physique.

Revue indépendante fraîche :0Critical,0nouvel Important,0nouveau Minor dans ce correctif. Deux chemins modifiés et empreintes9/48 vérifiés ; conclusions diagnostiques recevables à condition de garder la sous-couche causale UNKNOWN. L’Important de notice reste OPEN ; le Minor historique de l’assertion globale20 n’est pas clos par cette revue. Aucun changement d’assertion pour obtenir GREEN.

## Important de visibilité : séparé, non autorisé

failedVerify et c.notice restent dans les options repliées de ContextualInstrument. Aucun acte distinct permettant leur correction n’a été trouvé. Le patch historique est conservé ; une proposition exacte est recalée sur les deux fichiers actuels. `git apply --check` PASS signifie seulement que les hunks s’appliquent, **pas que les tests sont verts**. Aucun hunk n’a été appliqué, aucun test de ce correctif exécuté.

Périmètre proposé exclusivement : ContextualInstrument.tsx et ContextualInstrument.test.ts. Sortir les mêmes faits d’échec/notice des options, avec leur annonce polite ; aucun callback ou commande supplémentaire. Prévoir RED→GREEN d’une vérification échouée options fermées avec0recordFact, et d’une notice du contrôleur visible. Réconcilier les pins et la lease avant tout futur apply.

Empreinte du patch notice proposé :
`5cada86472f65ea66e9f59b1a51890efa5df6475b17f6a8298cb6db99987c9b9`

Les pins exacts et le texte d’acte proposé sont dans le dossier. **BUILD_NOT_AUTHORIZED pour la notice.** Il s’agit de la seule extension de build proposée ; aucune modification native de rôle n’est actuellement justifiée.

## Statut terminal et prochaine opération

Direction visuelle acceptée avec réserves conservée. Libellé accessible corrigé et vérifié sous GO existant. ACCESSIBILITY_HOLD maintenu : rôle exposé après remount et focus de lecteur non qualifiés. INTEGRATION_HOLD maintenu : Important notice séparé et gates précédentes non levées. CI protégée et GOV-MERGE-01 non engagés sur un code non committé et encore HOLD.

Prochaine autorisation de code utile : le patch notice exact à deux chemins, toujours proposé. En parallèle, la preuve AX exige une lecture indépendante admissible avant de décider d’un correctif système ou d’un nouveau scope ; aucun ajustement produit spéculatif proposé. Aucun nouveau choix de DA, contrat SCI, stockage, API, permission ou release demandé.

## Référence technique examinée

L’issue React Native57515 décrit une autre perte de traits liée au recyclage. Le correctif de dérivation des traits est présent dans les sources installées0.88. Cela ne démontre pas la cause locale ; les vrais traits UIKit mesurés ici restent corrects. [Issue officielle](https://github.com/react/react-native/issues/57515).

## Continuité de décision visuelle

Croquis DM-01 et famille Carnet conservés. Une information par porteur : seul le nom accessible répétitions est dédupliqué ; l’unité machine et le label visuel demeurent. Comparaison à la référence admise : zéro prop visible changée, aucune nouvelle planche artistique. Delta unique lié à la demande PO : « Supprimer la répétition accessible Répétitions, répétitions ». Les baselines V1 et16références conditionnelles ne sont pas modifiées.
