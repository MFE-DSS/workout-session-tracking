# Architecture, ports et focus — proposition sans apply

## Inventaire nominatif

| Élément actuel | Conserver | Remplacer dans le futur scope |
|---|---|---|
| ValuePair.tsx | valeurs contrôlées, input refs, FieldVisibilityContext, largeur mesurée, reflow, unités | Pressable limité au nombre et ses instructions ; fermeture textuelle interne ; nom onCancel |
| ExperienceScreen.tsx | safe-area y=47 observée, clipping, reveal rects, footer, KeyboardAvoidingView | Rien ; source épinglée, lecture seule |
| ContextualInstrument.tsx | readOnly/busy, UUID/identités, draft/before, edit/cancel/submit/sync, code/label des reçus, garde flight | Raccordement onEndEditing ; rang d’outils du footer ; annulation compacte avec handler existant |
| TrainingExecutionScreen.tsx | typed/before, edit/commitEdit/cancelEdit, onSetValue, onValidatePressIn/onValidate | Raccordement fin d’édition ; footer Legacy avec enregistrement indisponible pendant transaction ; retirer Garder/Saisir comme affordances |
| PlanV3ExecutionScreen.tsx | load/reps/edit, eventTime→recordFact→sync→read, unité, source contextual ou fallback | Raccordement fin d’édition et outils sans inventer un cancel ; garder la commande actuelle et sa position actuelle |
| Action.tsx / ReceiptStatus.tsx / tokens.ts | primitives et palette actuelles | Rien |
| composants LOCKED / ValueDial historique | consumers extérieurs intacts | Rien ; aucune migration générale |

Le code courant possède deux Pressable numériques, pas deux boutons Modifier supplémentaires. Les textes Saisir/Modifier vivent dans leurs Pressable ; les unités en sont les voisines non pressables. Le futur changement élargit ces mêmes gestes à toute la fenêtre. La ligne visible « répétitions » sous le chiffre sera supprimée car le label Répétitions porte déjà cette unité, sans retirer le contexte accessible.

## Interface de présentation proposée

`ValuePair` conserve `values: Readonly<Record<Field,string>>`, `unitLabel`, `editable`, `editing`, `errors`, `onEdit(Field)` et `onChange(Field,string)`. Seul `onCancel():void` est renommé en `onEndEditing():void`. Ce port ne signifie jamais « annuler la série ».

`InputEditingTools({onEndEditing:()=>void,onCancelEditing?:()=>void,disabled?:boolean})` est exporté du **même fichier**, sans nouvel état de saisie. Il est rendu par le consumer dans le footer existant, après la commande principale. Une seule activation du chevron produit Keyboard.dismiss puis le port de fermeture. Les annulations demeurent les fonctions parentes, pas une copie de leur logique.

Aucun nouveau contrôleur, store, contexte de brouillon, parseur numérique, commande ou payload. Les chaînes `17,5`, `0`, vide et les états intermédiaires restent transmises brutes par onChange ; chaque consumer conserve sa conversion et sa validation actuelles.

## Contrat de fenêtre et de focus

1. Une racine View stable par field (`load` / `reps`) porte la référence de mesure. Aucun key lié à la valeur, au statut, à la fonte ou à la révision n’est introduit.
2. Inactive et modifiable : une seule Pressable englobe le nom, le nombre et l’unité. TestID context-edit-load/reps conservé. Pas de Pressable imbriquée.
3. Active : un TextInput natif reste monté à la même identité de champ pendant les frappes et le scroll. Nom et unité restent dans la même fenêtre mesurée. onFocus enregistre cette fenêtre auprès de FieldVisibilityContext.
4. Passage de champ : onEdit de l’autre fenêtre ; aucune fermeture/commit/annulation intermédiaire au onBlur. Les valeurs sont contrôlées par le parent.
5. Non modifiable : texte accessible atomique, aucun handler de tap ni hint d’édition. Conserver les testIDs et `accessibilityState.disabled=true` de compatibilité, avec rôle de lecture et sans fabriquer une nouvelle permission.
6. Fin : onSubmitEditing ou chevron, même fermeture. Le clavier qui se masque seul ne produit aucune commande. Annulation : uniquement le port existant du consumer.
7. Fontaine/scroll/IME : pas de remount de champ ; rectangle de la fenêtre complète révélé, callbacks de mesure devenus obsolètes refusés par le mécanisme existant. Retour du focus après fermeture à qualifier nativement, pas inféré de setState.

## Table des handlers à préserver

| Consumer | Tap de fenêtre | Frappe | Fin d’édition | Annulation existante | Enregistrement |
|---|---|---|---|---|---|
| ContextualInstrument | edit(field), même readOnly/busy | setDraft chaîne | setEditing(null), garder draft | cancel(): before + dismissal | submit(), même flight, c.eventTime, c.recordFact, sync/read |
| Legacy | edit(field), même set courant | setTyped chaîne | commitEdit(): onSetValue des deux changements | cancelEdit(), aucune écriture du brouillon | après retour canonique : mêmes onValidatePressIn/onValidate(id) |
| V3 fallback | setEdit(field), même loading | setLoad/setReps | setEdit(null) | aucun nouveau cancel | même bloc record et at=c.eventTime au clic |

Le fallback fournit aujourd’hui `editable={!c.loading}` ; le consumer contextual ajoute ses gardes readOnly. La nouvelle famille n’unifie pas ces autorités par une couleur ou un statut de design. Le gate doit vérifier les données effectives de chaque consumer ; un besoin de changer ses droits exige un amendement distinct.

## Régressions nécessaires

- Tap nombre, unité et bord intérieur : un seul onEdit(field), jamais SET/FINISH.
- Rôle/hint accessible conforme à editable ; pending, refus, correction négative et readback n’obtiennent pas d’édition par le rendu.
- Même objet/current-set/windows pendant ready→pending→ACK→readback ; mêmes valeurs et contexte.
- Switch load↔reps, scroll, hot font, native dismiss et cancel ; aucune chaîne perdue, aucun commit au blur.
- Legacy : fermer applique exactement les deux changements au même set ; aucun validate au même clic. Ne valider qu’après les props canoniques réelles, conserver le timing press-in.
- V3 : enregistrement unique, eventTime au clic, estimated inchangé, machine/PER_IMPLEMENT sans conversion.
- Texte et erreurs existantes non masqués par le nouveau footer ; l’Important de notice actuellement ouvert n’est pas réputé corrigé.

Deux tests supplémentaires de périmètre sont proposés : contextual/compositionContinuity.test.ts et plan/planV3RecordTime.test.ts. Le second contient statiquement des anciens sélecteurs ValueDial/Garder, incompatibles avec le consumer R2 lu ; son résultat est UNKNOWN ici, aucun test exécuté dans cette préparation. Au futur build, conserver son éventuel rouge initial, adapter seulement les gestes admis et préserver ses assertions littérales de timestamp/payload.
