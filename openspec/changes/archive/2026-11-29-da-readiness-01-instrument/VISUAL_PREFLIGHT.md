# Préflight visuel — delta consommateur, pas nouveau master

## Référence validée

G1 accepté le25novembre, PNGfd700af1774bdff14b2bf8d970aa7c6c579ccffd8626b516a4bd422030c15278, SVG9c9ab6a34295f096346448ce58a55eba5a7207ccef3dae2e2a17f5f53a51e94a. L’organisation BodyMap/lecture/source est acquise. L’image d’intention jointe au mandat29novembre illustre une expérience, pas une anatomie ou palette de remplacement. Aucun nouveau dessin produit ici.

## Changement unique demandé

Passer de la localisation adjacente à un instrument opérable : sélectionner une zone, lire la preuve documentaire, explorer ses faits puis revenir à MISSION. Les20chemins proposés dans BUILD_SCOPE bornent cette intégration. L’entrée MISSION est un lien consommateur read-only ; les quatre références MISSION V1, D4 et les primitives sont intactes. Le croquis historique vide reste conservé comme référence, sans réécriture de ses pixels.

## Organisation de reconstruction proposée

```text
Retour MISSION                  Travail documenté
Fenêtre14jours  [7 /14 /28]       Actualiser
┌ instrument unique ───────────────────────────┐
│ [une fenêtre BodyMap]  Zone sélectionnée      │
│                       N / au moins N / —     │
│                       quantité ≠ date        │
│ [index des11zones, une sélection]             │
│ Autres dimensions (3sans caméra)              │
│ Mémoire : exercice → occurrence/série → source│
│ Capture UTC · précédente si applicable        │
└──────────────────────────────────────────────┘
```

Ce schéma décrit des interactions du scope proposé, pas de nouveaux pixels acceptés. Valeurs ci-dessus symboliques : aucun N inventé dans une capture QA réelle.

Cotes de départ cohérentes avec G1 :390pt, gutter20, largeur utile350 ; fenêtre132×180, espacement12, lecture restante206. À360dp, largeur utile320 et lecture176 ; si labels/unités ne tiennent pas, passage en colonne. Aucune dimension de primitive modifiée. Les dimensions finales suivent les insets réels.

Typographie : titre compact `type.bodyStrong`, valeur documentaire `type.figure`40, unités via NumericReadout, explications `type.body/small`. Ne pas utiliser readout68/clock112 pour une carte de total. Le contrat NumericReadout et ses plafonds de fontes restent intacts ; le reste reflow verticalement, sans écrêtage ouréduction de contenu critique. Une limite LOCKED bloquante appelle un amendement distinct, pas un override silencieux.

Sélection : index tactile48dp et état selected/label ; la zone BodyMap garde son `system` de localisation. Aucun ambre de fatigue ni couleur codée par intensité. Les boutons/scissions sont les contrôles AUREN existants ; aucune nouvelle palette.

## Inventaire sans doublons

SOURCE_MAPPING identifie chaque porteur. La valeur appartient au relevé une seule fois ; la copie « précédent » ne réaffiche pas une valeur actuelle supposée. L’image est une localisation ; la sélection est annoncée par l’index et le titre. Les causes techniques sont dans la profondeur accessible, jamais supprimées.

## Comparaison avec la référence

Le storyboard final juxtapose le G1 acquis et le vrai parcours ConnectedApp ; les couples avant/après conservent les mêmes faits/source et distinguent les fixtures des lectures QA. Pas de rebaseline d’un composant LOCKED pour faire passer une CI. Aucune capture nouvelle revendiquée dans cette préparation.

## Accessibilité / surfaces petites et agrandies

Ordre : retour/titre → fenêtre → index → zone/relevé/qualité → exercices → fait sélectionné → sources/actualiser. Le focus initial va au titre de la lecture ; le focus revient au déclencheur après fermeture d’un détail. Le BodyMap peut être retiré de l’arbre AT par son wrapper si son annonce duplique le titre ; sa géométrie n’est pas éditée. Les trois dimensions hors dessin ont des boutons nommés.

360/480dp, fonte1,0 et1,786 ; valeurs/unités/statuts entiers, scrolling réel vers dernière commande. Aucun IME requis : ce lecteur ne saisit pas de nombres. Safe areas/status/navigation système respectées dans le vrai client. Les réserves D4 à grande fonte, TalkBack exhaustif et appareil physique restent distinctes et ne deviennent pas PASS par le rendu du seul instrument.
