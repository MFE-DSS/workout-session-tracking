# DM-01 - proposition unique de correction accessible

## Diagnostic et choix
Source admise2c6b3838064c1ada3ca73638cb7f693eb0c472575830eb6d299b1954fddfbd34 revérifiée9/9. À froid Confirmed est texte ; après remount, l’exposition AX est divergente malgré les props texte et les traits UIKit StaticText/NotEnabled. Aucun changement de rôle natif, ReceiptStatus, palette, géométrie ou clavier n’est justifié à ce stade. Localisation précise de la divergence dans le pont/exposition AX encore UNKNOWN.

La duplication active vient de `${label}, ${unit}` avec les deux chaînes Répétitions/répétitions. Choix : nommer le champ répétitions une fois, garder la charge et son unité exacte.

## Autorisation applicable
Le GO CARNET-DM01-GO-BUILD-FINAL-20261215 admet déjà ValuePair.tsx, ValuePair.test.ts et les régressions d’accessibilité. La revue PO du16décembre demande de supprimer cette répétition et permet les correctifs relevant d’un acte effectif. Le delta ci-dessous reste dans ces deux chemins et dans la responsabilité du libellé existant. Aucun nouveau GO BUILD inféré pour ReceiptStatus ou un module natif.

## Fichiers et RED
- clients/mobile/src/ui/experience/ValuePair.tsx : conditionner uniquement accessibilityLabel du TextInput selon field.
- clients/mobile/src/ui/experience/ValuePair.test.ts : témoin actif9répétitions, nom exact Répétitions ; charge17,5 avec kg affichés exact ; aucun callback d’édition/commande produit par le rendu. Le témoin doit échouer avant correction sur Répétitions, répétitions.

## Critères
Même libellé visuel et même unité charge ; label natif Répétitions une fois ; frappe, focus et clavier conservés ; tests ciblés et broad verts ; ancienne source acceptée conservée ; nouvelle empreinte et provenance native. Aucun SET lors de taps readonly. Rôles AX après remount et retour du focus lecteur conservent HOLD tant que non qualifiés. L’Important notice conserve sa proposition et son GO séparés, sans application.
