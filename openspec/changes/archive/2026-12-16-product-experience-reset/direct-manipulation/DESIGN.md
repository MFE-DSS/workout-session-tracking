# Manipulation directe — une seule proposition

**DESIGN ADMITTED · DM01 SCOPE ADMITTED · BUILD NOT AUTHORIZED.** Direction Carnet conservée ; les affordances actuelles rejetées ne sont pas renommées en pixels acceptés.

## Décision de composition proposée

Un seul instrument clair contient deux fenêtres tactiles jumelles. Chaque fenêtre porte une seule fois son nom, sa valeur et son unité. La fenêtre complète, y compris l’unité et son espace intérieur, est la cible. Aucun lien « Saisir » ou « Modifier », aucune flèche d’édition, aucun bouton « Terminer la saisie » dans le bloc.

Constat source : le nombre était déjà pressable ; « Modifier » était un texte dans ce même Pressable, pas un deuxième handler. L’unité restait hors cible. Le gain proposé est la reconnaissance de l’objet et l’extension cohérente de sa cible, pas une réduction de gestes déjà mesurée.

Pour les répétitions, le label « Répétitions » porte aussi l’unité : pas de deuxième ligne répétant le même mot sous 9. L’accessibilité lit « Répétitions, 9 ». La charge conserve son unité exacte distincte, par exemple « kg affichés ».

Au repos éditable : léger creux de surface, limite inférieure nette et espace régulier autour du nombre. Ces signes utilisent les tokens existants, sans inventer une autre couleur. Au tap, la même fenêtre devient un TextInput natif : bord continu de deux points, curseur et contraste de surface. Le changement de géométrie et le curseur restent reconnaissables en niveaux de gris. Le nombre ne se déplace pas vers un formulaire séparé.

Pending ou fait relu : même couple de valeurs, mais surface de lecture sans creux ni soulignement d’édition ; absence de Pressable et de hint d’édition quand le parent ne l’autorise pas. La lecture reste atomique et accessible. La couleur n’est jamais l’autorité de modification.

La police, les tokens charbon/papier/bleu et les autres destinations ne changent pas. Les fenêtres conservent les repères de série et de contexte fournis par leur consumer ; aucun BodyMap, temps, score ou progression inventé.

## Quatre états, une même série

| État | Objet visible | Interaction | Commande fournie par le consumer |
|---|---|---|---|
| Ready | Deux fenêtres de saisie, valeurs absentes représentées par — | Tap sur valeur **ou unité** ouvre ce champ | Dans la scène PAUSED : Consigner un fait déjà réalisé ; désactivé tant que les valeurs sont insuffisantes |
| Editing | Même fenêtre active, 17,5 kg affichés et 9 répétitions | Clavier decimal-pad/number-pad réel, passage direct à l’autre fenêtre | Même commande et mêmes gardes ; aucun enregistrement au blur ou à la fermeture |
| Pending | Même objet, valeurs conservées et lecture seule selon autorité actuelle | Aucun tap ne fabrique une correction du fait | Vérifier l’enregistrement ; ni nouvel op_id ni second SET |
| Confirmed | Même fait relu, statut explicite | Lecture puis sources existantes | Continuer la séance uniquement si le consumer l’expose ; aucun START implicite |

ACK reste distinct de Confirmed : « Reçu par le serveur · lecture à vérifier ». Refus, UNKNOWN, absence de contexte et révision négative conservent leurs refus/récupérations. Ils sont dans la matrice de tests, sans produire une galerie supplémentaire.

## Clavier et outils hors du bloc

Le bloc ne contient plus de commande textuelle de fin d’édition. Un petit rang d’outils, dans le footer existant et **après** l’action principale, expose une cible de fermeture du clavier avec un pictogramme clavier avec chevron bas. Une commande brève « Annuler » n’existe que lorsque le consumer possède déjà ce handler. Chaque cible mesure au moins 48 unités logiques dans cette proposition ; Annuler grandit avec la fonte, sans cap de lisibilité, et son label accessible complet demeure présent. Les glyphes ne sont pas des champs ni une nouvelle méthode de saisie.

Un seul export local `InputEditingTools` est proposé dans ValuePair.tsx : `onEndEditing`, `onCancelEditing?`, `disabled?`. Il n’accepte aucun callback SET, save ou storage et ne possède aucun brouillon. Il invoque les handlers actuels ; le clavier système reste le seul clavier. Aucun nouvel asset ou module partagé.

La fermeture native et ce chevron appellent le même port de fin d’édition. **Pas d’enregistrement au onBlur**, pas de fermeture provoquée par un changement de champ, pas d’appel métier sur keyboardDidHide. Le retour Android conserve le handler existant de chaque consumer. Son comportement avec l’IME reste à observer.

L’API InputAccessoryView est marquée deprecated dans les types RN0.88 épinglés. La proposition ne l’introduit pas : les outils appartiennent à l’application, au footer déjà disponible. Pas de dépendance, de migration native ou de faux pavé numérique.

## Grande fonte et densité

À partir du seuil de reflow existant fontScale>=1,6, les fenêtres s’empilent ; aucune valeur n’est réduite pour tenir sur une ligne. La largeur mesurée et le retour 1→1,786→1 déjà corrigés restent conservés. Le parent ExperienceScreen révèle toujours la fenêtre active entière avec son unité sous la safe-area, et le footer reste hors du scroll.

Le retrait des deux instructions de fenêtre et de la rangée interne de fin d’édition réduit la densité du bloc papier. C’est une **hypothèse de conception**, pas un gain mesuré sur du code natif nouveau. Mesurer les rectangles avant/après à données identiques : surface du bloc, nombre de contrôles, distance fenêtre active→commande, recouvrement IME et valeurs accessibles. Le footer reste dans sa zone de pouce actuelle ; aucune promesse de nouvelle position globale n’est déduite des fragments de design.

Les planches Editing réservent l’emprise de 356 dp observée dans la preuve iOS précédente. Elles ne dessinent ni touches ni comportement de clavier. Les deux captures natives historiques jointes permettent de lire le vrai clavier ; elles ne montrent pas cette proposition. Android et les autres emprises demandent leur observation propre.

## Limite Legacy explicite

Legacy possède actuellement une transaction typed/before : la fin d’édition applique les deux valeurs modifiées à `onSetValue`, sans valider la série. La nouvelle géométrie ne doit pas transmettre onValidate immédiatement après ces callbacks, car les props peuvent encore contenir les anciennes valeurs.

Proposition : pendant cette transaction Legacy, le bouton « Enregistrer la série » reste indisponible ; la fermeture du clavier termine la transaction par le commitEdit existant. Après le retour réel du brouillon canonique, le clic d’enregistrement utilise les handlers et le timestamp d’action actuels. Aucun SET différé, promesse de lecture, horloge ou latch supplémentaire dans l’UI. Le bouton « Garder cette saisie » serait retiré, son rôle restant porté par la fermeture d’édition. Le coût assumé est un geste de fermeture en Legacy ; cela reste à admettre au présent gate, pas à masquer comme une équivalence avec V3.

Les V3 gardent leurs chaînes contrôlées et leur commande explicite déjà existante. Les différences de cycle de vie sont préservées, alors que le geste sur les valeurs, le clavier et les outils sont communs.

## Portée de déverrouillage DM-01

Remplacer seulement la grammaire de ValuePair et les outils de son édition pour ses trois consumers. Supprimer les mots visibles Saisir/Modifier/Terminer et le port historique ambigu onCancel, remplacé par le nom de présentation onEndEditing avec **les mêmes fonctions clientes**. Les identifiants de test, chaînes brutes, unités et références de fenêtres restent stables. La commande Annuler utilise seulement les annulations déjà présentes.

Les primitives LOCKED historiques, tokens globaux, baselines V1/V2, Action, ReceiptStatus, ExperienceScreen et les contrôleurs restent en lecture seule. La présente décision de design n’amende aucun contrat canonique. L’application de DM-01 exige admission de scope puis GO BUILD explicite. L’Important de notice et le SIGSEGV de Reload restent séparés.
