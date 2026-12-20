# `AUREN_VISUAL_CONTRACT` — ce que le produit doit continuer à montrer

**Statut** : actif · **Décision opérateur** : 2026-10-25 (`DA-GOV-01`)
**Gate automatique** : job CI `visual-contract`, comparaison de captures sur les fixtures de
`clients/mobile/src/ui/contract/fixtures.ts`, baselines dans `clients/mobile/visual-contract/baselines/`.
**Documents liés** :
- `AUREN_CALIBRATION_SYSTEM.md` (spec LOCKED v1) ;
- `AUREN_VISUAL_BACKBONE.md §8` (DA, roadmap) ;
- `AUREN_UI_ITERATION_PROTOCOL.md` et `CLAUDE.md §5.6–5.9` (garde-fous d'itération) ;
- gabarit de tâche visuelle : `docs/templates/VISUAL_SPRINT_TEMPLATE.md`.

---

## 0. Pourquoi

Les tests structurels protègent des invariants de code, **pas l'identité visuelle approuvée**.
DA-02.4 l'a montré : tous les tests passaient, et pourtant l'ADN horizontal du rail validé avait été
remplacé par une autre représentation. Ce contrat fixe ce qui ne doit pas bouger, et le gate le vérifie
au pixel.

## 1. Trois niveaux d'autorité

Ce sont des **métadonnées de gouvernance** : aucun code ne les déduit.

| Statut | Règle |
|---|---|
| **LOCKED** | **ne change pas visuellement sans approbation explicite de l'opérateur** |
| **CONSTRAINED** | évolue **seulement** à l'intérieur des invariants écrits ici |
| **EXPLORATION** | change librement dans le périmètre de la tranche ; n'a aucune autorité tant que l'opérateur ne l'a pas promu |

## 2. Registre

| Visual ID | Statut | Rôle | Autorité |
|---|---|---|---|
| `CALIBRATION-LINE-V1` | **LOCKED** (ADN) ; détails **CONSTRAINED** | coût relatif d'un écart à la prescription | DA-02.2 (PR #286) |
| `REFERENCE-MARKER-V1` | **LOCKED** | la prescription du moteur | DA-02.2 — `clients/mobile/src/ui/calibration/geometry.ts` |
| `ACTIVE-CURSOR-V1` | **LOCKED** | la décision de l'opérateur | DA-02.2 — `clients/mobile/src/ui/calibration/geometry.ts` |
| `FRAME-C-V1` | **LOCKED** (structure) ; composition intérieure **non verrouillée** | le module d'instrument | DA-02.3 (PR #287) — `clients/mobile/src/ui/instrument/frameGeometry.ts` (`rail`) |
| `SEMANTIC-TOKENS-V1` | **LOCKED** (sens) | `signal` = curseur / action de l'opérateur · `system` = prescription / calcul d'AUREN, information fournie par AUREN (dont la zone BodyMap mise en avant, DA-04.1 — **jamais** `signal`) · `perfBelow` EASY · `ink` TARGET · `perfAbove` PUSH · `alert` HIGH COST (« coût », jamais « danger ») | `clients/mobile/src/ui/theme.ts`, `AUREN_CALIBRATION_SYSTEM §3` |
| `CALIBRATION-FIELD-V1` | **EXPLORATION**, hors chemin critique | rail vertical « en champ » : visualisation secondaire possible (plein écran, analyse), **jamais le contrôle de charge principal** | DA-02.3 ; décision opérateur DA-02.4 n° 4 |
| `INSTRUMENT-SURFACE-B1` | **LOCKED** (2026-10-25, « ACCEPT — LOCK B.1 ») | Frame C + rail en ligne pleine largeur + valeur souveraine au-dessus + chiffre prescrit sous le bloc du rail | DA-02.4B.1 — `clients/mobile/src/ui/instrument/HorizontalInstrumentSurface.tsx` (§8) |
| `INSTRUMENT-SURFACE-B2` | **LOCKED** (2026-10-25, « ACCEPT » B.2) | la même surface **au repos** : échelle chiffrée et noms de zone masqués ; l'état réglage est `INSTRUMENT-SURFACE-B1` | DA-02.4B.2 — `HorizontalInstrumentSurface` (`presentation`), `disclosure.ts` (§10) |
| `INSTRUMENT-CONTROLS-B3` | **LOCKED** (2026-10-25, « ACCEPT » B.3) | les commandes − / + sous le cadre (P1) : second moyen de régler, sans précision de glissé | DA-02.4B.3 — `StepControls.tsx`, `stepModel.ts`, `InstrumentWithStepControls.tsx` (§11) |
| `RECESSED-WINDOW-V1` | **LOCKED** (2026-10-25, W1 · Inset) | la sous-zone interne d'un instrument : un champ creusé dans Frame C, pas une carte | DA-02.5 — `RecessedWindow.tsx`, `recessedWindowGeometry.ts`, `windowContent.ts` (§12) |
| `NUMERIC-READOUT-V1` | **LOCKED** (2026-10-25, « ACCEPT » DA-02.6) | une seule façon de poser un chiffre : rôle, unité, décimale, taille mesurée | DA-02.6 — `NumericReadout.tsx`, `readoutModel.ts` (§13) ; ses baselines sont celles des surfaces et des fenêtres qui l'utilisent |
| `SESSION-CARD-R1` | **LOCKED** (cible, banc seulement — 2026-10-26) | la carte de série verticale : l'exercice, ses fenêtres d'information, et **tout en bas** l'instrument de charge avec ses touches | DA-02.7 R1 — `SessionSetCard.tsx` (§17) ; jamais monté sur l'écran de séance tant que le moteur ne fournit pas les bornes de zone (E7) |
| `AUREN-MARK-V1` | **LOCKED** (2026-10-27, « ACCEPT » DA-03.2) | la marque du fabricant : le curseur de l'opérateur au-dessus du repère du système, un axe de visée, le vide entre eux | DA-03.2 — `design/auren/source/brand/mark/`, `AurenMark.tsx`, `markGeometry.ts` (§18) ; asset `provisional` tant que le nom n'est pas dégagé |
| `AUREN-APP-ICON-V1` | **LOCKED** (2026-10-27 ; révisée le 2026-10-28, DA-03.3b : « le défaut proposé en monochrome ») | l'icône de l'app : `AUREN-MARK-V1` à 54 %, en une seule encre `ink` sur `field` ; le verre et les apparences sont ceux du système | DA-03.3 — `clients/mobile/assets/AurenAppIcon.icon` (Icon Composer), gate `visual-contract/app-icon/` (§19) |
| `PUSH-A-BODYMAP-TRIPTYCH-V1` | **LOCKED** (2026-10-29, « ACCEPT T1 » puis « oui go ») | la localisation fonctionnelle des zones de Push A : trois caméras sur le **même** master BodyMap, la zone mise en avant en `system` | DA-04.1 — `clients/mobile/src/ui/bodymap/` (§20) ; banc seulement, monté sur **aucun** écran produit |
| `BODYMAP-ZONES-V1` | **LOCKED** (2026-10-29, « Ok, très bien ») | une caméra par zone, **agnostique de tout programme** (zone → image) ; le panneau d'une séance se **déduit** de ses exercices (exercice → zones) | DA-04.2 — `clients/mobile/src/ui/bodymap/` (§21) ; banc seulement |
| `MOTION-ZOOM` | ⏸ **DIFFÉRÉ** (2026-10-31, « mets tout ça de côté […] c'est à faire ») | le zoom biomécanique : le muscle pendant la répétition | DA-04.4 — rien de livré ; recherche, sources et pièges consignés (§23) ; backlog `MOTION-V2` |
| `COMPLETE-SCREEN-V1` | **LOCKED** (2026-10-31, « OK ») | la fin de séance : les zones travaillées en BodyMap, séries faites par zone | `CompleteScreen.tsx`, `zonesDone.ts` (§26) ; 2 baselines d'écran entier (cadre haut) |
| `MISSION-SCREEN-V1` | **LOCKED** (2026-10-31, « go ») | la séance proposée avec son BodyMap, dérivé par le serveur ; moins de texte | `MissionScreen.tsx`, `mobile_read_models.session_zones` (§25) ; 4 baselines d'écran entier |
| `EXECUTION-SCREEN-V1` | **LOCKED** (2026-10-31, « go ») | l'écran d'exercice réel : la zone de l'exercice en série, la zone de l'exercice suivant au repos, moins de texte, icônes dessinées, cadrans réduits | DA-05.1 — `ExecutionScreen.tsx`, `components.tsx` (§24) ; 6 baselines d'écran entier |
| `BODYMAP-MIT-BODY-V1` | **LOCKED** (2026-10-31, « ouais go on va se satisfaire de cela pour l'instant ») | le corps que dessinent §20 et §21 : `react-native-body-highlighter` 3.2.0 (MIT) vendorisé, chemins intouchés, crédit dans l'app ; remplace le master dans le runtime, le master reste source de conception | DA-04.3 — `clients/mobile/vendor/react-native-body-highlighter/`, `bodyGeometry.ts` (§22) ; les 18 baselines de §20 et §21 refaites |
| `INSTRUMENT-SURFACE` | **EXPLORATION** | les itérations suivantes de la surface (§9) | partent de `INSTRUMENT-SURFACE-B1` / `-B2` / `INSTRUMENT-CONTROLS-B3` |

---

## 3. `CALIBRATION-LINE-V1` — fiche complète

| Champ | Valeur |
|---|---|
| **Visual ID** | `CALIBRATION-LINE-V1` |
| **Statut** | LOCKED (ADN), détails CONSTRAINED |
| **Rôle sémantique** | montrer en un regard la prescription du moteur, la décision de l'opérateur et le coût relatif de l'écart (EASY · TARGET · PUSH · HIGH COST) |
| **Source d'autorité** | DA-02.2, PR #286 (`10a3c8d`). Code : `clients/mobile/src/ui/calibration/CalibrationRail.tsx`, `layout.ts`, `geometry.ts`, `ReferenceMarker.tsx`, `ActiveCursor.tsx` |
| **Baselines approuvées** | `calibration-line-320-target`, `calibration-line-390-target`, `calibration-line-390-push`, `calibration-line-390-high-cost` (`clients/mobile/visual-contract/baselines/manifest.json`) |
| **Fixtures requises** | TARGET (choix = prescription), PUSH, HIGH COST ; données du banc DA-02.2 (55–85 kg par pas de 2,5, prescription 70) |
| **Largeurs requises** | 320 et 390 |

**MUST PRESERVE**
- une **ligne de base horizontale** sur toute la largeur utile ;
- le **curseur au-dessus** de la ligne ;
- le **repère sous** la ligne ;
- une relation verticale nette entre le curseur, le repère et l'index choisi ;
- la **bande de zones**, qui fait partie du rail ;
- `signal` = le curseur de l'opérateur ; `system` = la prescription ;
- la géométrie des deux marqueurs, inchangée.

**MUST NEVER**
- remplacer le rail horizontal par des barres verticales « en champ » ;
- faire pivoter le rail ;
- retirer la ligne de base au REST ;
- retirer l'identité de la bande de zones au REST ;
- **donner de la largeur du rail à un autre module** ;
- redessiner le curseur ou le repère ;
- introduire une nouvelle couleur sémantique.

**MAY CHANGE** (CONSTRAINED)
- la densité des index mineurs ;
- la visibilité de l'échelle chiffrée ;
- la visibilité des noms de zone ;
- la typographie secondaire ;
- l'espacement autour.

Tout changement de ce type fait quand même rougir le gate : il passe par une approbation de baseline (§5).

## 4. Fiches courtes des autres éléments LOCKED

| Visual ID | MUST PRESERVE | MAY CHANGE | MUST NEVER | Fixtures / largeurs requises |
|---|---|---|---|---|
| `REFERENCE-MARKER-V1` | 6u × 4u ; fente de 1u = un index ; paroi de 2,5u ; encoche de 1u × 0,6u ; angles droits ; posé sous la ligne | sa couleur seulement via le token `system` | arrondi, flèche, pin, triangle ; couleur codée en dur | couvert par les 4 baselines de `CALIBRATION-LINE-V1` ; fixture isolée à ajouter |
| `ACTIVE-CURSOR-V1` | 6u × 10u ; même fente, même paroi, même largeur que le repère ; seul porteur du `signal` plein | — | pastille ronde, poignée SaaS, flèche ; perte de la fente | couvert par les 4 baselines ; fixture isolée à ajouter |
| `FRAME-C-V1` | rectiligne ; bord bas = rail de montage d'1u ; deux marques de registration d'1u ; trait secondaire de 0,35u ; marge ≥ 2u | la composition intérieure (DA-02.4B) | arrondi générique, ombre, dégradé, texture, décor | `frame-c-390x220-empty` (u = 4), `frame-c-320x180-empty` (u = 3) — approuvées le 2026-10-25 (G2), avant toute composition |
| `SEMANTIC-TOKENS-V1` | le **sens** de chaque rôle (§2) | une valeur, **seulement** avec une mesure de contraste (`CLAUDE.md §5.4`) | un rôle détourné : `alert` = interdit, `signal` hors action de l'opérateur | — |

## 5. Protocole de test visuel

Pour chaque composant protégé :
1. ouvrir la fixture (`?fixture=<id>` sur le build `EXPO_PUBLIC_GALLERY=contract`) ;
2. être dans l'état exact de la fixture, sans mouvement (mouvement réduit) ;
3. capturer ;
4. comparer à la baseline approuvée, **tolérance zéro pixel** (seul le bruit de couleur est toléré) ;
5. échouer sur toute différence.

**Un échec n'est pas automatiquement un bug : il signifie REVUE VISUELLE REQUISE.**
- **Si le changement n'était pas voulu**, on corrige le code ; la baseline ne bouge pas.
- **S'il était voulu, seul l'opérateur l'approuve.** Les étapes :
  1. `bash clients/mobile/visual-contract/run.sh approve` ;
  2. mise à jour de `manifest.json` (`sha256`, `approved_by`, `approved_on`) ;
  3. avant / après présenté.
- Le gate **n'écrit jamais** une baseline (`updateSnapshots: 'none'`).
- `tests/test_visual_contract_governance.py` rougit si un PNG change sans son entrée de manifeste.

**Environnement figé** : image `mcr.microsoft.com/playwright:v1.63.0-noble`, épinglée par empreinte, en `linux/amd64`, identique en local (`run.sh`) et en CI. Chromium, polices, plateforme, viewport, langue, fuseau et mouvement réduit sont fixés. Une différence est donc un changement visuel, pas un environnement.

## 6. Décisions de l'opérateur sur DA-02.4 (2026-10-25)

1. On repart du **rail en ligne DA-02.2**, en pleine largeur.
2. **REST garde la ligne et la bande.** On retire surtout les nombres secondaires et les noms inutiles, **jamais l'ADN**.
3. **La profondeur vient de la relation mécanique** curseur au-dessus → ligne → repère dessous, **pas d'un second rectangle sombre**.
4. Le rail vertical « en champ » sort du chemin critique (EXPLORATION, usage secondaire possible).
5. **La valeur est souveraine, au-dessus, sans prendre un pixel de largeur au rail.**
6. **180 × 120** : un instrument compact spécifique.
7. DA-02.4 est **rejeté**. On ne garde que le **principe** REST / ADJUSTING / COMMITTED, le **correctif des noms de zone** et les **mesures** ; la composition, jamais. Le code retenu sera revu à part.

**Chemin critique** : DA-GOV-01 Visual Contract → DA-02.4B Horizontal Instrument Surface → Recessed Window → Numeric Readout system → Logo.

## 7. Décisions de l'opérateur sur DA-02.4B.1 (2026-10-25)

| # | Décision |
|---|---|
| G1 | Les 4 baselines `calibration-line-*` sont **approuvées explicitement**. Elles font autorité pour le rail DA-02.2 **seul**. La collision « 70 » et les doublons verbal-visuels qu'elles contiennent sont des propriétés **connues** du rail autonome, pas des qualités voulues |
| G2 | Frame C vide est gardé (`frame-c-*-empty`) **avant** toute composition dedans |
| G3 | Les doublons se résolvent **par la composition**, jamais en changeant le rendu par défaut du rail |
| P1 | `CalibrationRail.tsx` reçoit des props de **présentation** opt-out (`showReadout` en B.1). Défaut = rendu verrouillé, aucune sémantique ni géométrie touchée, aucune connaissance de la surface |
| P2 | Le « 2× » de DA-02.3 ne s'applique pas au rail en ligne : `u` suit la densité (4 à 390, 3 à 320) |
| D-A | Le delta chiffré est **retiré** de la surface : l'écart curseur → repère le montre |
| D-B | Le chiffre prescrit s'écrit **sous** le repère, sans mot. À 390, il passe sous la rangée des noms de zone (option (i)), seule place qui respecte à la fois D-B et la rangée gardée en B.1 |
| — | Le double « 70 » (échelle chiffrée + chiffre prescrit) en PUSH et HIGH COST à 390 est **accepté jusqu'à B.2**, qui masquera l'échelle au repos |
| Gate | **« ACCEPT — LOCK B.1 »** : les six compositions deviennent les baselines de `INSTRUMENT-SURFACE-B1` |

## 8. `INSTRUMENT-SURFACE-B1` — fiche

| Champ | Valeur |
|---|---|
| **Statut** | LOCKED |
| **Rôle sémantique** | la décision de charge en un regard : la valeur choisie d'abord, puis sa relation à la prescription sur le rail |
| **Source d'autorité** | DA-02.4B.1. Code : `HorizontalInstrumentSurface.tsx`, plus `CalibrationRail.tsx` (`showReadout={false}`) et `InstrumentFrame` (`rail`), inchangés |
| **Baselines approuvées** | `surface-390x290-target`, `surface-390x290-push`, `surface-390x290-high-cost`, `surface-320x210-target`, `surface-320x210-push`, `surface-320x210-high-cost` |
| **Largeurs requises** | 390 × 290 (cadre u = 4, rail u = 6), 320 × 210 (cadre u = 3, rail u = 4,5) — depuis R2 (§15) |

**MUST PRESERVE**
- tout `CALIBRATION-LINE-V1` et tout `FRAME-C-V1` ;
- le rail prend **toute** la largeur du champ de contenu ; rien ne se pose à côté ;
- la valeur choisie au-dessus, souveraine (`type.readout` à 390, `type.figure` à 320), avec son unité, tirée de `selectedValue` et `unit` seulement ;
- le chiffre prescrit sous le bloc du rail, centré sur le repère, en `system`, sans mot ;
- une information, une seule fois : pas de « PRESCRIT », pas de « ±0 · TARGET », pas de delta chiffré.

**MUST NEVER**
- réintroduire la lecture interne du rail dans la surface ;
- laisser un élément sortir du champ de contenu du cadre (la capture de revue le mesure et échoue).

## 9. Itérations suivantes demandées par l'opérateur (2026-10-25, à l'acceptation de B.1)

Chacune est **une** itération, avec son propre gate visuel. Celles qui touchent un élément LOCKED passent par une baseline approuvée.

| # | Demande (mots de l'opérateur, résumés) | Touche | Tranche |
|---|---|---|---|
| R1 | dans la séance, la surface **centrée au milieu de la carte**, en plus grand ; précisé le 2026-10-26 : le poids et les boutons **tout en bas** d'une carte verticale, l'exercice et ses pièces d'information au-dessus | nouvelle cible `SESSION-CARD-R1` (banc) ; l'intégration produit attend E7 | ✅ DA-02.7 R1, composition cible (§17) |
| R2 | le rail **un peu plus haut**, posé **plus bas**, pour mieux voir ses index | `INSTRUMENT-SURFACE-B1` / `-B2`, `INSTRUMENT-CONTROLS-B3` → nouvelles baselines ; `CALIBRATION-LINE-V1` inchangé (option ajoutée, défaut intact) | ✅ DA-02.7 R2, option B retenue (§15) |
| R3 | des boutons **+ / −** comme second moyen de régler, en plus du glissé | `INSTRUMENT-SURFACE` (élément ajouté) ; le rail porte déjà `onIncrement` / `onDecrement` | ✅ DA-02.4B.3, acceptée (§11) |
| R5 | les boutons − / + **plus « cockpit »**, dans la DA de l'instrument (opérateur, à l'acceptation de B.3) | `INSTRUMENT-CONTROLS-B3` (LOCKED) → nouvelle baseline | ✅ DA-02.7 R5, allure **Rail** retenue (§16) |
| R4 | la **surbrillance de la zone** traversée plus contrastée, pour savoir où l'on est | `CALIBRATION-LINE-V1` (LOCKED : opacité des zones inactives) → nouvelle baseline | ✅ DA-02.7 R4, variante V1 retenue (§14) |
| B.2 | divulgation progressive REST / ADJUSTING (déjà prévue) | `INSTRUMENT-SURFACE` + props `showScale` / `showZoneLabels` | ✅ DA-02.4B.2, acceptée (§10) |

## 10. `INSTRUMENT-SURFACE-B2` — divulgation progressive (2026-10-25)

**Décisions de l'opérateur** (croquis validé avant le code) :
- au repos, le chiffre prescrit **reste** ; seuls l'échelle chiffrée et les noms de zone se retirent ;
- le « 70 » est **fixe** : même place dans les deux états, aucun saut sous le doigt ;
- retour au repos **1,5 s après le dernier geste** ; chaque geste relance le délai.

| Champ | Valeur |
|---|---|
| **Baselines approuvées** | `surface-390x290-target-rest`, `surface-390x290-push-rest`, `surface-390x290-high-cost-rest` (repos) ; l'état réglage reste gardé par les six `surface-*` de B.1 |
| **320 × 210** | en densité regular, le rail n'a ni échelle ni noms : le repos y est **identique à l'octet** à B.1, aucune baseline de plus |
| **Code** | `CalibrationRail.tsx` : props `showScale`, `showZoneLabels` (défaut = rendu verrouillé) ; `HorizontalInstrumentSurface` : `presentation` (défaut `adjusting` = B.1) ; `disclosure.ts` : contrôleur pur, minuterie injectée |

**MUST PRESERVE** : tout `INSTRUMENT-SURFACE-B1` ; au repos, la ligne, la bande, le curseur, le repère et le chiffre prescrit ; aucune position ne change entre les deux états.
**MUST NEVER** : retirer la ligne ou la bande au repos ; faire bouger la valeur, le rail ou le chiffre prescrit quand l'échelle apparaît ; décrire l'état autrement à l'accessibilité (même libellé dans les deux états).

## 11. `INSTRUMENT-CONTROLS-B3` — commandes − / + (2026-10-25)

**Décisions de l'opérateur** : placement **P1, sous le cadre** ; boutons **beaucoup plus gros**, **rapprochés du centre**, **grisés** pour dire qu'on peut appuyer ; « − 2,5 » / « + 2,5 ». Accepté tel quel ; l'allure plus cockpit est venue ensuite (R5, §16).

| Champ | Valeur |
|---|---|
| **Baselines approuvées** (12 ; `adjusting` = juste après « + », un pas au-dessus) | `controls-390x290-target-rest`, `controls-390x290-push-rest`, `controls-390x290-high-cost-rest`, `controls-390x290-target-adjusting`, `controls-390x290-push-adjusting`, `controls-390x290-high-cost-adjusting`, `controls-320x210-target-rest`, `controls-320x210-push-rest`, `controls-320x210-high-cost-rest`, `controls-320x210-target-adjusting`, `controls-320x210-push-adjusting`, `controls-320x210-high-cost-adjusting` |
| **Géométrie** | sous le cadre, à 2u ; hauteur `ACTION_HEIGHT` (68) ; largeur 35 % du module chacun ; écart 4u ; paire centrée. 390 : 137 × 68 en x 62 / 215 ; 320 : 112 × 68 en x 54 / 178. **Ne dépend que de la largeur** |
| **Traitement** (depuis R5, §16) | chaque touche est un petit Frame C : face `plate`, trait `ink3` au poids secondaire de Frame C sur trois côtés, **rail de montage d'1u** en bas et **deux marques de registration d'1u × 1,6u** posées dessus, en `ink3` ; appui : la face descend en `field`, trait, rail et marques passent en `ink` ; glyphe `ink` (15,4 : 1 sur `plate`), pas affiché en `ink2` (9,1 : 1) ; inactif aux bornes : `ink3` (5,7 : 1), sans pas affiché. Aucun `signal` |
| **Comportement** | − / + = index précédent / suivant des `steps` fournis (`stepModel.neighborStep`), rien n'est calculé ; l'appui passe par `onSelectPosition`, le même rappel que le glissé, donc la divulgation se réveille et le délai de 1,5 s repart sans seconde minuterie |
| **Accessibilité** | boutons « Diminuer de 2,5 kilos » / « Augmenter de 2,5 kilos », inactifs aux bornes ; le rail garde son rôle ajustable et dit seul la valeur |

**MUST PRESERVE** : tout `INSTRUMENT-SURFACE-B1` / `-B2` au-dessus, inchangé ; le rail à pleine largeur ; rien à gauche ni à droite du rail ; la position des boutons dans tous les états.
**MUST NEVER** : un bouton en `signal` ; un pas calculé côté client ; un second chemin de sélection ou une seconde minuterie.

## 12. `RECESSED-WINDOW-V1` — la sous-zone de l'instrument (2026-10-25)

**Décision de l'opérateur** : parmi W1 · Inset, W2 · Slot et W3 · Rail recess (explorés sur F1 / F2 / F3 à 390 et 320), **W1** : le plus neutre, un contour fermé autour d'une information ; **les valeurs les plus grosses possibles**. W2 et W3 sont retirés du code.

| Champ | Valeur |
|---|---|
| **Rôle** | une sous-zone montée dans un InstrumentFrame (BodyMap, performance précédente, cible, récupération, substitutions, métadonnées de série, lectures secondaires) ; **jamais une carte** |
| **Baselines approuvées** | `window-390x220-f1`, `window-390x220-f2`, `window-390x220-f3-pair`, `window-390x220-f3-split`, `window-320x180-f1`, `window-320x180-f2`, `window-320x180-f3-pair`, `window-320x180-f3-split` |
| **Géométrie** (tout en `u`) | aplat `field` (plus sombre que la face `plate` du cadre) ; contour en `line` à 0,25u (Frame C : 0,35u en `ink3`) ; **une seule coupure** de 3u dans le bord haut, à 4u du bord droit ; une marque de registration d'1u × 1,6u en bas à gauche, en `ink3` ; marge intérieure 2u |
| **Disposition** | `windowLayout` : une fenêtre, deux égales, ou 60/40 ; écart de 2u (le châssis reste visible entre deux fenêtres : une machine, pas deux cartes) |
| **Valeurs** | le plus grand rôle existant qui tient, **mesuré** depuis DA-02.6 (`FittedReadout`, §13) ; la capture de revue vérifie qu'aucune valeur n'est coupée |

**MUST PRESERVE** : plus calme que Frame C (trait plus fin, couleur plus sourde) ; lisible en monochrome ; contenu toujours dans le champ de la fenêtre ; fenêtres jamais superposées, toujours dans le champ de Frame C.
**MUST NEVER** : arrondi, ombre, dégradé, lueur, texture ; une couleur sémantique (une fenêtre ne porte aucun état) ; modifier Frame C pour loger une fenêtre ; une taille de texte hors des rôles existants.

## 13. `NUMERIC-READOUT-V1` — la lecture chiffrée (2026-10-25)

**Décisions de l'opérateur** : l'unité **après** la valeur, en petit (actuel) ; la partie décimale **de la même taille** que l'entier (actuel). Gate DA-02.6 : **« ACCEPT »** sur la taille mesurée.

| Règle | Valeur |
|---|---|
| **Rôles** | `readout` 68 · `figure` 40 · `exercise` 30 (`NUMERAL_ROLES`), du plus grand au plus petit ; **jamais une taille nouvelle** |
| **Ligne** | boîte de ligne = 1,05 × la taille |
| **Unité** | après la valeur, précédée d'une espace, à 0,4 × la taille, graisse 700, `ink2` ; sa boîte de ligne = sa taille : **elle n'agrandit jamais la ligne** (leçon DA-02.4B.1) |
| **Décimale** | même taille que l'entier ; séparateur français (`formatValue`) |
| **Chiffres** | tabulaires ; agrandissement d'accessibilité plafonné (`NUMERAL_FONT_SCALE_CAP`) |
| **Taille dans un espace contraint** (`FittedReadout`) | la valeur est posée une fois dans chaque rôle, sans contrainte et invisible ; le plus grand rôle dont la largeur **mesurée** tient (et dont la ligne tient, étiquette comprise) l'emporte ; la valeur n'est montrée qu'une fois la mesure faite ; le gate attend la fin de la mesure |
| **Qui l'utilise** | la valeur souveraine de l'instrument (`HorizontalInstrumentSurface`, rendu identique au pixel) ; les valeurs des Recessed Windows (taille mesurée) |

**MUST PRESERVE** : une valeur n'est jamais coupée ; un même contenu dans des fenêtres voisines prend la même taille quand elle tient (mesure, pas estimation) ; aucune image à la mauvaise taille.
**MUST NEVER** : une taille de chiffre hors des trois rôles ; une unité plus grosse que 0,4 × la valeur ; une décimale réduite ou surélevée ; une estimation de largeur à la place de la mesure.

## 14. R4 — la zone traversée se détache (DA-02.7, 2026-10-26)

**Décision de l'opérateur** : « la surbrillance, je la trouve très légère […] l'idée, c'est vraiment qu'on voit très bien le rail, qu'on voit bien aussi les index […] on va dire que c'est OK » ; puis « tu prends le recommandé et boucle ». Variante retenue : **V1**.

| Règle | Avant (DA-02.2) | Après (R4 V1) |
|---|---|---|
| bande d'une zone **inactive** | opacité 0,5 | opacité **0,35** (`INACTIVE_ZONE_OPACITY.band`) |
| index et nom d'une zone **inactive** | opacité 0,45 | opacité **0,30** (`INACTIVE_ZONE_OPACITY.mark`) |
| zone **active** (celle du curseur) | opacité 1 | opacité 1 (inchangé) |

Aucune couleur neuve, aucun token modifié : seul l'écart entre la zone active et les autres grandit. La géométrie du rail, des marqueurs et de la bande est inchangée.

**Baselines ré-approuvées** (25) : les 4 de `CALIBRATION-LINE-V1`, les 9 de `INSTRUMENT-SURFACE-B1` / `-B2`, les 12 de `INSTRUMENT-CONTROLS-B3` — toutes portent le rail. `FRAME-C-V1` et `RECESSED-WINDOW-V1` ne bougent pas.

**Noté pour plus tard (opérateur)** : les **proportions** des zones EASY / TARGET / PUSH / HIGH COST dépendent de l'incrément de charge de chaque exercice ; elles viendront du moteur, pas du dessin. Les fixtures gardent les bornes de démonstration (55–85 kg, pas de 2,5, prescription 70).

## 15. R2 — un rail plus grand, posé plus bas (DA-02.7, 2026-10-26)

**Décision de l'opérateur** : « le rail plus grand qui descend, oui, là, tu peux partir sur le B u6 sans hésiter ». Option **B** retenue parmi A (u = 5, module 260) et B (u = 6, module 290).

| Règle | Avant (B.1) | Après (R2 B) |
|---|---|---|
| grille du rail dans la surface | celle de sa densité (4 à 390, 3 à 320) | **1,5 ×** celle-ci (`SURFACE_RAIL_SCALE`) : **6** à 390, **4,5** à 320 |
| grille de Frame C | 4 / 3 | 4 / 3 (inchangée) |
| écart valeur → rail | 3 unités du rail | **4** unités du rail |
| module | 390 × 220 · 320 × 180 | **390 × 290 · 320 × 210** |

Tout grandit avec la grille du rail — index, bande, curseur, repère — sans rien redessiner : les marqueurs gardent leurs proportions (6u × 10u, 6u × 4u). Le rail garde toute la largeur du champ.

**`CALIBRATION-LINE-V1` inchangé** : le rail reçoit une option `gridUnit` dont le défaut est la grille de sa densité ; ses 4 baselines restent identiques à l'octet. `FRAME-C-V1` et `RECESSED-WINDOW-V1` aussi.

**Baselines remplacées** (21) : les `surface-*` et `controls-*` passent de 390x220 / 320x180 à 390x290 / 320x210. À 320, la règle est la même (1,5 ×) ; la hauteur 210 laisse une respiration voisine de celle de 390 (≈ 17 px au-dessus et au-dessous, contre ≈ 15 px).

## 16. R5 — les touches − / + dans la grammaire de l'instrument (DA-02.7, 2026-10-26)

**Décision de l'opérateur** : « rail ou récède […] ou peut-être index […] ce que tu recommanderais, fais-le » ; « tout sauf le basique ». Allure **Rail** retenue parmi Rail · Recessed · Index (même place, même taille pour les trois).

**Pourquoi Rail** : c'est la seule des trois qui reprend la pièce la plus reconnaissable de l'instrument — le rail de montage et les registrations de Frame C. La touche se lit comme un module monté sur la même machine, pas comme un bouton d'interface. Recessed aurait confondu une commande avec une fenêtre de lecture ; Index ajoutait une fente sans fonction.

| Règle | Avant (B.3) | Après (R5 Rail) |
|---|---|---|
| face | `line` | `plate` (celle de Frame C) |
| bord | trait `ink3` sur 4 côtés | trait `ink3` sur 3 côtés + rail d'1u en bas |
| repères | — | 2 marques d'1u × 1,6u sur le rail, à 2u des bords |
| appui | face `plate`, trait `ink` | face `field` (la touche s'enfonce), trait, rail et marques en `ink` |
| contraste du glyphe | 12,1 : 1 | 15,4 : 1 |

Géométrie, comportement et accessibilité **inchangés** (§11). **Baselines ré-approuvées** : les 12 `controls-*`. Les 23 autres restent identiques à l'octet.

## 17. `SESSION-CARD-R1` — la carte de série verticale (DA-02.7, 2026-10-26)

**Décision de l'opérateur** : « la partie avec le poids et les boutons, c'est tout en bas de ce cadran rectangulaire vertical, car entre, on va mettre l'exercice, les infos de l'exercice, du cockpit sur comment bien le faire, d'autres pièces avec ce même design » ; « tu prends le recommandé et boucle ».

| Champ | Valeur |
|---|---|
| **Statut** | LOCKED comme **cible** ; banc seulement : l'écran de séance ne dessine pas le rail sans les bornes de zone du moteur (E7) |
| **Baselines approuvées** | `session-card-390x844-push-rest`, `session-card-390x844-push-adjusting` |
| **Lecture, de haut en bas** | en-tête (série, répétitions, exercice) · module 60/40 (BodyMap · « Dernière ») · module en paire (« Repos » · consigne d'exécution) · **instrument** (`INSTRUMENT-SURFACE-B1` / `-B2`, 390 × 290) · **touches** (`INSTRUMENT-CONTROLS-B3`) |
| **Géométrie** (`sessionCardLayout`) | barre d'état 48 · en-tête 72 · écart 8 entre modules · paire 120 · instrument 290 + touches · indicateur d'accueil 34 ; le premier module prend le reste (188 à 844) : **aucun vide non voulu** |
| **Largeur** | pleine largeur : avec des marges de 20 px, l'instrument tomberait à 350, sous la densité expanded (360) |
| **Pièces non dessinées** | la consigne d'exécution est un **emplacement nommé** en pointillé, comme le BodyMap : jamais un faux contenu |

**MUST PRESERVE** : l'instrument et ses touches **en bas**, sous le pouce ; les pièces d'information **au-dessus**, en Recessed Windows dans Frame C ; chaque pièce verrouillée telle quelle (aucune n'est redessinée pour la carte) ; une information une seule fois (la charge choisie n'est dite que par l'instrument ; « Dernière » est la performance précédente, pas la décision).
**MUST NEVER** : monter la carte sur l'écran de séance avec des bornes inventées ; une marge latérale qui fait passer l'instrument sous 360 ; un emplacement en pointillé présenté comme une fonction livrée.

## 18. `AUREN-MARK-V1` — la marque (DA-03.2, 2026-10-27)

**Décision de l'opérateur** : « ACCEPT — `MARK-D-HYBRID` becomes `AUREN-MARK-V1` » ; A2 retiré du chemin critique (historique d'exploration seulement) ; « do not redesign the geometry ».

**Ce qui la forme** — et pourquoi : la marque est faite des deux pièces que le produit a déjà approuvées, avec leur sens.
- en haut, le **curseur actif** (`ACTIVE-CURSOR-V1`) : ce que tient l'opérateur, sa décision ;
- en bas, le **repère de référence** (`REFERENCE-MARKER-V1`) : ce que pose le système, la prescription ;
- **un seul axe de visée** : les deux fentes alignées, la décision juste au-dessus de la prescription ;
- **le vide entre eux**, haut d'une fente. **Le rail n'est pas dessiné** : il est ce vide.

| Champ | Valeur |
|---|---|
| **Statut** | LOCKED (géométrie) · asset `provisional` (`AUREN_VISUAL_ASSET_MANIFEST` §5quater : clearance du nom ouverte) · monté sur **aucun** écran produit |
| **Sources** | `design/auren/source/brand/mark/mark-primary.svg` (grille 32), `mark-compact.svg` (grille 16), `mark-micro.svg` (grille 12) ; sans couleur (`currentColor`) |
| **Exécution** | `AurenMark` (`clients/mobile/src/ui/brand/AurenMark.tsx`) : l'appelant donne une taille et une encre, **jamais** le dessin ; `markDrawingFor` choisit |
| **Baselines approuvées** | `mark-v1-128-paper`, `mark-v1-128-inverse`, `mark-v1-12-micro`, `mark-v1-16-compact`, `mark-v1-32-primary`, `mark-v1-64-primary`, `mark-v1-frame-c-390x290`, `mark-v1-session-card-390x844`, `mark-v1-splash-390x844` |
| **Garde** | `tests/test_auren_mark_v1.py` (sources = géométrie d'exécution, aucune couleur, grille entière, règle de taille) ; `markGeometry.test.ts` (sélection, axe, écart, proportions) |

**Règle de taille optique** — trois tailles d'**une seule** marque, pas trois marques :

| Taille rendue | Dessin | Exact au pixel à |
|---|---|---|
| **20 px et plus** | `mark-primary` | 32 · 64 · 128 |
| **16 à 19 px** | `mark-compact` | 16 |
| **12 à 15 px** | `mark-micro` | 12 |
| **moins de 12 px** | **rien n'est rendu** | — |

Pourquoi trois dessins : une fente d'un pixel centrée tombe sur un demi-pixel. Le dessin de grille 32 forcé à 16 px perd ses fentes ; forcé à 12 px, ses deux pièces se soudent et l'écart disparaît (audit au pixel, DA-03.2). Chaque dessin est donc recalé sur sa propre grille ; à 16 px la marque fait 7 px de large et son axe se décale d'un demi-pixel (correction d'asymétrie permise).

**Géométrie verrouillée** (grille 32) : murs : fente = **2,5 : 1** (celui d'`ActiveCursor`) ; les deux pièces ont **la même largeur** et **le même axe** ; écart = **une fente** ; fentes à 6 / 14 et 3 / 7 de leur pièce (même proportion) ; **deux primitives**.

**Couleur** : monochrome. Toute encre est un token existant passé à l'exécution. Le traitement deux couleurs — curseur en `signal`, repère en `system` — n'est employé sur **aucune** surface de marque depuis le 2026-10-28 (DA-03.3b, l'opérateur : « je préfère la version contraste, sans la couleur orange-bleuâtre »). Dans l'instrument, `signal` et `system` gardent leur sens (`SEMANTIC-TOKENS-V1`) : là, ce n'est pas de la marque, c'est la lecture.

**MUST PRESERVE** : l'écart, les proportions des fentes, le rapport mur / fente, l'alignement, la silhouette, le nombre de primitives — **aucun ne change sans un nouvel arbitrage explicite de l'opérateur** ; la règle de taille ; la marque sans texte adjacent n'a pas de nom (rôle décoratif, le nom est dit par le texte).
**MUST NEVER** : rendre la marque sous 12 px ; laisser l'appelant choisir le dessin ; ajouter un rail, un cercle, un écusson, une lettre ; inscrire une couleur dans la géométrie ; remettre le traitement deux couleurs sur une surface de marque sans nouvel arbitrage ; un dégradé, une ombre, une lueur, un relief.

## 19. `AUREN-APP-ICON-V1` — l'icône de l'app (DA-03.3, 2026-10-27 ; révisée DA-03.3b, 2026-10-28)

**Décision de l'opérateur** :
- le 2026-10-27, « ACCEPT I2 — SEMANTIC » (curseur `signal` sur repère `system`) ; I3 retiré ;
- **révisée le 2026-10-28 (DA-03.3b)**, avant le partage du compte rendu final : « je préfère la version contraste, sans la couleur orange-bleuâtre », puis, devant la planche I1 / I2, « ouais parfait […] le défaut proposé en monochrome ».

**I1 remplace I2** : la même marque, à la même échelle et au même centrage, en une seule encre. I2 reste dans l'historique (PR #312), il n'est pas une icône concurrente.

**Composition** — la marque n'est jamais redessinée pour remplir le carré :

| Couche | Contenu | Token |
|---|---|---|
| 0 | le fond | `field` |
| 1 | la marque : curseur actif au-dessus du repère de référence, une seule couche | `ink` |

`AUREN-MARK-V1` `mark-primary`, **24 px par unité de grille sur 1024** (marque à **54 %** de la hauteur), jamais étirée, centrée horizontalement, **remontée de 16 px** (centre optique). Le large vide latéral est **voulu**. Aucun repère de registration, aucun rail, aucune géométrie décorative.

| Champ | Valeur |
|---|---|
| **Source** | `clients/mobile/assets/AurenAppIcon.icon` — document Icon Composer : `icon.json` (un groupe) + une couche SVG plate `mark.svg` (deux pièces en `ink`), opaque, sans effet |
| **Matière** | retenue : ombre neutre à 0,35, aucune translucidité ajoutée ; masque, Liquid Glass, ombres, reflets et apparences sont **rendus par le système**, jamais inscrits dans les SVG |
| **Intégration** | `app.json` → `ios.icon` ; Expo prebuild copie le document et règle `ASSETCATALOG_COMPILER_APPICON_NAME = AurenAppIcon` ; `actool` le compile (`CFBundleIconName = AurenAppIcon`, repli PNG pour les iOS antérieurs) |
| **Replis plats** (même composition, sans verre) | Android adaptatif (avant-plan, fond, monochrome : marque à 54 % de la zone **visible**), icône racine Expo, favicon Expo, pack PWA web |
| **Baselines approuvées** (rendues par `ictool`, identiques à l'octet aux rendus I1 de la planche DA-03.3 ; réapprouvées le 2026-10-28) | `app-icon-v1-default`, `app-icon-v1-dark`, `app-icon-v1-mono`, `app-icon-v1-clear-light`, `app-icon-v1-clear-dark`, `app-icon-v1-tinted-light`, `app-icon-v1-tinted-dark` (1024) ; `app-icon-v1-default-60pt`, `app-icon-v1-default-40pt`, `app-icon-v1-default-29pt` (@3x) |
| **Gate** | `python3 scripts/check_app_icon.py check` : le moteur d'Apple, tolérance **zéro pixel** (rendu déterministe), **macOS + Xcode seulement** — ailleurs il refuse au lieu de passer ; `tests/test_auren_app_icon_v1.py` (CI) vérifie le document, la configuration et les empreintes |

**Comportement monochrome** (autoritaire) : l'icône est en une encre dans toutes les apparences ; le curseur et le repère restent **deux pièces distinctes par la seule géométrie** — fentes alignées, écart central visible. Les apparences sombre, mono, clear et teintée sont recolorées par le système ; seule l'apparence par défaut porte le choix de l'opérateur au pixel.

**Limites de l'outil, dites** : avec `ictool` 1.2, Mono est identique à l'octet à Clear light ; Clear est rendu sur un fond neutre, sans fond d'écran.

**Web — le favicon** : dans un onglet de 16 px, l'icône entière réduite mettrait la marque sous 12 px (interdit). Le favicon porte donc **la marque à son dessin de 16 px** (`mark-compact`) sur `field`, en `ink` : la même marque, à sa taille optique.

**MUST PRESERVE** : la géométrie de `AUREN-MARK-V1` ; l'échelle 54 % et le décalage optique ; une seule encre ; les effets côté système.
**MUST NEVER** : remplir le vide latéral pour le remplir ; ajouter des repères, un rail, un cadre ; inscrire du verre, une ombre, un flou ou un reflet dans les couches ; remettre `signal` / `system` dans l'icône ou ses replis (garde `test_the_icon_carries_no_signal_or_system`) ; maintenir I2 comme icône concurrente.

## 20. `PUSH-A-BODYMAP-TRIPTYCH-V1` — la localisation des zones de Push A (DA-04.1, 2026-10-29)

**Décision de l'opérateur** : « ACCEPT T1 — THREE EQUAL WINDOWS » ; « Do NOT extend `signal` to anatomical localisation […] Use `system` for the foreground BodyMap zone » ; « Orientation takes precedence over active-zone percentage » ; gate final : « oui go ».

> **DA-04.3 (2026-10-31)** : la géométrie, les caméras (boîtes), le traitement, les contrastes et l'attribution ci-dessous sont **remplacés par §22** (corps MIT). Le reste de cette section tient.

**Ce que c'est** : trois **caméras** sur le **même** master BodyMap (`design/auren/source/bodymap/auren_bodymap_master.svg`, autorisé en builds internes, DA-04.0b), jamais une seconde anatomie. Le BodyMap V1 est une **localisation fonctionnelle** : où se situe principalement la famille musculaire, jamais quelle structure travaille ni dans quelle proportion.

| Champ | Valeur |
|---|---|
| **Statut** | LOCKED · banc seulement : monté sur **aucun** écran produit, ni dans la vraie carte de séance |
| **Caméras** (`viewPresets.ts`) | `push-pecs` face, boîte 38 · 38 · 44 × 34 · `push-delt-lat` face, 34 · 36 · 52 × 30 (de dos, le deltoïde postérieur du master le recouvre) · `push-triceps` dos, 152 · 40 · 56 × 40 ; unités du master (viewBox `0 0 240 200`) |
| **Règle de caméra** (`cameraFor`) | la boîte est élargie au format de la fenêtre, **jamais coupée**, et reste dans sa moitié du master (face x 0–120, dos x 120–240) ; déterministe |
| **Composition** (`triptychLayout`) | T1 : trois Recessed Windows égales dans un Frame C, 2u d'écart ; 390 × 180 ; libellé produit (`label_fr`) en tête de fenêtre, deux lignes au plus, jamais dans le SVG |
| **Traitement** (`BodyMapView`) | zone mise en avant : `system` plein, peinte en dernier (aucun chemin modifié) ; silhouette `ink3` à 0,16 ; autres zones : remplissage `ink3` à 0,06 + filet `ink3` à 0,45, 0,75 px |
| **Contrastes mesurés** (sur `field`) | zone / silhouette **8,99 : 1** · filet / remplissage 2,1 : 1 · silhouette / fond 1,22 : 1 |
| **Part de la zone** (préférence 35–50 %, l'orientation prime) | pectoraux 49–58 % des zones visibles ; deltoïdes latéraux 15–21 % ; triceps 17–22 % — **acceptés** |
| **Attribution** | centrale, dans la feuille « Journal local » (section Licences), texte du registre mot pour mot ; jamais répétée dans les fenêtres |
| **Baselines approuvées** | `bodymap-t1-390x180`, `bodymap-crop-390x188-push-pecs`, `bodymap-crop-390x188-push-delt-lat`, `bodymap-crop-390x188-push-triceps`, `bodymap-context-390-push-pecs` |
| **Gardes** | `tests/test_auren_bodymap_runtime.py` (CI : module = master au caractère près, attribution = registre, préréglages = zones et libellés du contrat, rien dans le runtime web) ; `viewPresets.test.ts` (caméras, disposition) |
| **T2** | exploré (une dominante + deux secondaires), **non retenu** : la dominante agrandissait la géométrie source au-delà de son échelle utile |

**Dette `ANATOMY-V2` consignée** (master intouché) : pectoraux, petites crêtes au bord supérieur en fort agrandissement ; deltoïde latéral, se lit d'abord comme « épaule » (accepté) ; triceps, encoche en haut visible à la taille de la carte ; dorsaux et sangle abdominale (contexte, Servier), contours dentelés dans la caméra de dos.

**MUST PRESERVE** : un seul master, des caméras seulement ; la zone en `system`, seule couleur ; le contexte en ossature silencieuse ; l'ordre « zone > contexte > châssis » ; l'orientation avant le pourcentage.
**MUST NEVER** : `signal` (ou tout ambre) sur l'anatomie ; un pourcentage, une intensité, une carte d'activation, une revendication EMG, de récupération, de blessure ou d'efficacité ; redessiner, simplifier ou régénérer un chemin ; serrer une caméra pour atteindre un chiffre ; monter le BodyMap dans le runtime web ; afficher le BodyMap sans la section Licences dans l'app qui le porte.

## 21. `BODYMAP-ZONES-V1` — une image par zone, des séances qui s'en déduisent (DA-04.2, 2026-10-29)

**Décision de l'opérateur** : « de manière agnostique, tu associes les images à des zones de travail. Ces zones de travail sont après exploitées par des exercices comme muscles principaux ou secondaires […] Et après, les exercices sont ajoutés dans les programmes » ; sur la planche : « Ok, très bien. Donc, push A, les 4 zones, full body, 7 zones ».

**La chaîne, dans cet ordre** :

1. **zone → image** : une caméra par zone de la taxonomie (11), sur le même master, même règle que §20 (boîte gardée visible, élargie au format, jamais coupée). Aucune caméra ne connaît un programme.
2. **exercice → zones** : un exercice exploite une zone principale et, le cas échéant, des zones secondaires — données par le résolveur canonique (`resolve_exercise_zones`), jamais choisies par l'écran.
3. **séance → panneau** : le panneau d'une séance est **dérivé** de ses exercices (`sessionZones`) — leurs zones principales, dans l'ordre de première apparition. Il n'est **jamais** composé à la main.

| Champ | Valeur |
|---|---|
| **Statut** | LOCKED · banc seulement : monté sur **aucun** écran produit |
| **Caméras ajoutées** (`viewPresets.ts`) | deltoïdes postérieurs, dos largeur, dos épaisseur, ischios / fessiers, mollets : **dos** ; biceps, quadriceps, core / abdos : **face** ; ischios / fessiers gardent la taille, les mollets gardent les genoux. Les trois de §20 restent telles quelles |
| **Grille** (`zoneGridLayout`) | fenêtres **égales**, **trois par ligne au plus** (jamais plus larges qu'en T1, donc la géométrie n'est jamais agrandie au-delà de T1), lignes équilibrées, dernière ligne incomplète alignée à gauche ; 3 zones = **exactement** T1 ; 1 · 2 · 4 (2 × 2) · 5 (3 + 2) · 6 (3 + 3) · 7 (3 + 3 + 1) |
| **Baselines approuvées** | `bodymap-crop-390x188-delt-post`, `bodymap-crop-390x188-lats`, `bodymap-crop-390x188-upper-back`, `bodymap-crop-390x188-biceps`, `bodymap-crop-390x188-quads`, `bodymap-crop-390x188-posterior`, `bodymap-crop-390x188-calves`, `bodymap-crop-390x188-core` ; panneaux dérivés (un par forme de grille) `bodymap-session-liss-abs`, `bodymap-session-pull-a`, `bodymap-session-push-a`, `bodymap-session-short-upper`, `bodymap-session-full-body-morphotype-priority-v1` |
| **Gardes** | `tests/test_auren_bodymap_runtime.py` (une caméra par zone, libellés du contrat) ; `viewPresets.test.ts` (une caméra par zone, 3 zones = T1, forme de grille, fenêtres égales) |

**Dette `ANATOMY-V2` ajoutée** : dos largeur (Servier), zone source presque rectangulaire — elle localise, elle ne décrit pas les dorsaux.

**MUST PRESERVE** : une caméra par zone, indépendante des programmes ; le panneau de séance dérivé des exercices ; des fenêtres égales, trois par ligne au plus ; tout ce que §20 préserve.
**MUST NEVER** : une image propre à un programme ; un panneau composé à la main ; une zone devinée pour un exercice sans zone connue (il n'ajoute rien) ; une fenêtre plus large qu'en T1 ; tout ce que §20 interdit.

## 22. `BODYMAP-MIT-BODY-V1` — le BodyMap dessine le corps MIT (DA-04.3, 2026-10-31)

**Décision de l'opérateur**, après l'essai côte à côte : « pour tous les trucs isolés de muscles, c'est bon, là on statique, on va dire que ça c'est ok » ; « restons là-dessus, on va pas s'entêter ».

**Ce qui change** : la **géométrie** et le **traitement** de §20 et §21. Le corps dessiné n'est plus le master BodyParts3D / Servier mais celui de `react-native-body-highlighter` 3.2.0 (MIT, « Copyright (c) 2022 ELABBASSI Hicham »), vendorisé sous `clients/mobile/vendor/react-native-body-highlighter/` (`LICENSE` + `body.json` : chaînes `slug` et `d` lues comme texte, rien d'autre). `bodyGeometry.ts` en est **généré**, jamais édité à la main. Le master BodyParts3D reste la **source de conception** (`design/auren/source/bodymap/`, intouché) ; l'app ne le dessine plus.

**Ce qui ne change pas** : identifiants et libellés des onze caméras ; règle de caméra (élargie, jamais coupée, dans sa moitié) ; grille et panneaux dérivés de §21 ; zone en `system`, jamais `signal` ; aucune revendication.

| Champ | Valeur |
|---|---|
| **Statut** | **LOCKED** (2026-10-31, « ouais go on va se satisfaire de cela pour l'instant ») · banc seulement : monté sur **aucun** écran produit |
| **Correspondance zone → parties** (`ZONE_SLUGS`) | pectoraux `chest` · deltoïdes latéraux `deltoids` (face) · deltoïdes postérieurs `deltoids` (dos) · dos largeur `upper-back` · dos épaisseur `trapezius` · biceps `biceps` · triceps `triceps` · quadriceps `quadriceps` · ischios / fessiers `gluteal` + `hamstring` · mollets `calves` · core / abdos `abs` + `obliques` |
| **Caméras** (`PRESET_FRAMES`) | centrées sur la boîte de la zone ; hauteur visible = fraction du corps (tête–plante, 1 244,2 u) validée dans la spec de cadrage : 0,26 (deltoïdes) · 0,30 (pectoraux, triceps, dos épaisseur, biceps, mollets, core) · 0,32 (dos largeur) · 0,36 (quadriceps, ischios / fessiers) ; largeur = 1,3 × la zone. Canevas : face x 0–724, dos x 724–1448, hauteur 1 448 |
| **Traitement** (`BodyMapView`) | zone : `system` plein, peinte en dernier ; **toutes** les autres parties : un seul ton, `ink3` à 0,22 — les interstices entre parties dessinent les groupes ; aucun filet, aucune ombre, aucun dégradé ; aucun chemin modifié |
| **Contrastes mesurés** (sur `field` `#0A0B0D`) | zone / corps (`#27292D`) **8,10 : 1** · zone / fond 10,99 : 1 · corps / fond 1,36 : 1 |
| **Attribution** | centrale, feuille « Journal local » (section Licences) : paquet, version, copyright et licence lus de `BODY_SOURCE`, lien vers le texte MIT ; jamais dans les fenêtres. La mention non médicale reste |
| **Baselines approuvées** | les 18 de §20 et §21 (ids inchangés), refaites sur ce corps, identiques à l'octet aux rendus de la planche avant / après revue par l'opérateur le 2026-10-31 ; les 47 autres fixtures sont restées identiques au pixel |
| **Gardes** | `tests/test_auren_bodymap_runtime.py` (module = `body.json` au caractère près et même tarball ; LICENSE MIT avec le copyright ; crédit dans l'app ; onze zones, chaque partie présente sur son côté ; une caméra par zone ; rien dans le runtime web) ; `viewPresets.test.ts` (chaque caméra contient sa zone, reste dans sa moitié) |

**Dette `ANATOMY-V2` de §20 / §21** : celles qui tenaient au dessin du master (crêtes des pectoraux, encoche du triceps, dorsaux rectangulaires, contours dentelés) **ne s'appliquent plus** au runtime ; elles restent vraies pour le master, source de conception. Reste de ce corps : un seul `deltoids` par vue (face = latéral / antérieur, dos = postérieur), pas de dorsal distinct du haut du dos.

**MUST PRESERVE** : les chemins du paquet tels quels ; le crédit MIT dans l'app qui dessine ce corps ; tout ce que §20 et §21 préservent hors géométrie.
**MUST NEVER** : éditer `bodyGeometry.ts` à la main ; retoucher, simplifier ou régénérer un chemin du paquet ; retirer `LICENSE` ou le crédit ; tout ce que §20 et §21 interdisent.

## 23. `MOTION-ZOOM` — le zoom biomécanique, DIFFÉRÉ (DA-04.4, 2026-10-31)

**Décision de l'opérateur** : « le prototype, globalement, est moche. Donc, le cadran et tout, j'aime pas trop […] mets tout ça de côté, que c'est des choses qui seront à faire plus tard dans l'amélioration continue du software, de fournir une représentation 3D pertinente des faisceaux, des pectoraux, comment ils sont mis en place. J'utiliserai Midjourney […] mets-le de côté dans le data contract, c'est à faire. »

**Statut** : ⏸ **DIFFÉRÉ** — rien n'est livré, aucune baseline. Backlog `MOTION-V2` (`AUREN_VISUAL_BACKBONE §8.4`).

**Le besoin, dans les mots de l'opérateur** : « un zoom biomécanique de la zone […] où on voit la fibre contractée, se décontracter, comprendre les zones de risque […] un zoom technico-fonctionnel » ; demain : « une représentation 3D pertinente des faisceaux ».

**Ce qui a été essayé et pourquoi ce n'est pas retenu**

| Essai | Résultat | Verdict |
|---|---|---|
| Prototype dessiné : fibres en éventail dans le pectoral MIT, stries qui se serrent / s'ouvrent selon le tempo ; cadran de l'épaule vu de dessus ; piste de tempo | fonctionnel, déterministe, animations réduites respectées | **rejeté** (« moche », cadran non aimé) — non committé ; patch conservé hors dépôt |
| Images d'exercice RepDB (offre gratuite) | style dessin animé ; licence interdisant toute dérivation par IA | **rejeté** (« extrêmement moche ») |
| Pectoral MIT **déformé** par le modèle thoraco-scapulaire (ci-dessous) | la mécanique est juste et différenciée par faisceau | **source retenue pour plus tard** ; le rendu reste à concevoir |

**Ce que la recherche a établi** (licences lues à la source, 2026-10-31)

- **Aucune ressource ouverte ne montre déjà un muscle en mouvement pendant un exercice** : le mouvement est à produire.
- **Source de la mécanique — modèle thoraco-scapulaire** (Seth, Dong, Matias, Delp 2019, Stanford, simtk.org/projects/thoracoscapular) : **CC BY 4.0** (« Adapt … even commercially » ; crédit, lien vers la licence, mention « modifié »). Grand pectoral en **trois faisceaux** (claviculaire, thoracique moyen, thoracique inférieur), deltoïdes, dentelé, dorsal, coiffe, omoplate libre ; trajet et longueur de chaque faisceau à chaque instant. Moteur de calcul **OpenSim** (Apache-2.0), **hors app** : seules des données dérivées seraient embarquées.
- **Mesuré sur le développé incliné** (deux poses extrêmes écrites d'après les amplitudes publiées — Schütz et al. 2022, CC BY : coude ~95° → ~15°) : longueur de fibre normalisée, bas → haut — claviculaire **1,01 → 0,49**, moyen **0,95 → 0,73**, inférieur **0,85 → 0,74** ; bras vu de dessus **7° → 90°**. Calage sur le corps MIT de face : x = 365,5 − z × 825, y = 312 − (y − 0,008) × 825 ; l'insertion calculée tombe sous le deltoïde (x ≈ 221–252).
- **Pièges du modèle** : le coude est **verrouillé** dans le fichier publié (déverrouiller **avant** de construire le système, contrôler chaque valeur tenue) ; sa **longue portion du triceps s'allonge quand le coude s'étend — c'est faux** : n'en prendre que les muscles de l'épaule, et contrôler le sens de chaque muscle (il se raccourcit quand il travaille).
- **Autres sources utilisables** : modèle membre supérieur Stanford-VA (BSD-3) ; Rajagopal (MIT, jambes seulement) ; BodyParts3D (CC BY 4.0 depuis le 2025-02-27) ; InjuryMap (CC BY 4.0 sur son site, JPG ; le vecteur sur Commons est en CC BY-SA 4.0) ; Gray's Anatomy 1918 (domaine public) ; TogoTV (CC BY 4.0, sarcomère).
- **Exclus** : non commerciaux — MoBL-ARMS, MyoArm (MoBL en amont), AMASS, Fit3D, FLEX (contient pourtant le développé incliné), Human3.6M, OpenPose / OpenCap, OpenStax A&P **2ᵉ éd.** (désormais BY-NC-SA) ; origine inconnue — free-exercise-db ; fichiers bruts non redistribuables — Mixamo.

**Pour reprendre** : (1) l'opérateur fixe le rendu (référence Midjourney, vue 3D ou ¾) ; (2) un générateur hors app (OpenSim + modèle thoraco-scapulaire) écrit, par exercice, les images-clés du muscle — environ 3 à 5 jours pour le premier, puis ~1 jour par exercice d'épaule / poitrine / dos ; (3) l'app les joue ; animations réduites = image fixe. Le geste reste **un modèle, pas une mesure**, et le dit.

**MUST NEVER** (dès la reprise) : une revendication d'activation, d'intensité, d'efficacité ou de blessure ; une « zone de risque » au sens blessure (repère de technique seulement) ; une donnée de mouvement sous licence non commerciale ; une image régénérée pour contourner une licence.

## 24. `EXECUTION-SCREEN-V1` — l'écran d'exercice réel, avec sa zone (DA-05.1, 2026-10-31)

**Décision de l'opérateur** : sur la première planche (le module ne tenait pas : ~95 px libres sur 390 × 844), « je vais prendre ta recommandation » — le BodyMap au repos, pour l'exercice suivant — avec : « il y a quand même beaucoup de textes […] La dernière fois […] l'afficher pour quand c'est nécessaire, pas systématique » ; « les deux flèches pour changer d'exercice, faudrait qu'il soit un peu mieux inséré. Les trois petits points […] un peu mieux aussi » ; « les cases avec le poids, je pense que tu peux réduire un peu » ; « quand tu insères le truc des pectoraux, voilà ça, ouais, c'est bien ». Sur la seconde planche (série avec / sans zone, recommandé : avec) : « go ».

**Ce que c'est** : l'écran d'exécution **du produit** (`ExecutionScreen.tsx`), pas un banc. Gouverné au pixel sur un cadre d'iPhone 390 × 844 (barre d'état 47, indicateur d'accueil 34), plan Push A et plan « catch-up » du labo (`lab_fixture.json`).

| Champ | Valeur |
|---|---|
| **Statut** | **LOCKED** (2026-10-31, « go ») · monté dans l'app (labo et app connectée) |
| **Série** | nom + ⇄ · « Série n sur N · objectif a–b reps » · **zone de l'exercice** (fenêtre `BODYMAP-ZONES-V1` seule, pleine largeur, prend la place libre jusqu'à 150, **non dessinée sous 110**) · pastilles de série · **intention seule** · cadrans Charge / Reps · Valider · Passer |
| **« La dernière fois »** | seulement quand la charge du cadran **diffère** de la dernière charge (`showsLastTime`, `src/domain/lastTime.ts`) ; première fois : **une** phrase (« Première fois : la charge que tu valides devient ta référence. ») |
| **Repos avant un nouvel exercice** | anneau 140 · **zone de l'exercice suivant + « Dernière »** (module 60/40 verrouillé, 150) · panneau : rang, nom, schéma, « Machine prise ? Remplacer » · « Commencer maintenant » **sans** répéter le nom |
| **Icônes** (`IconButton`) | ✕ · ⋯ · ⇄ **dessinées** (tracés sur grille 24, trait 2, `ink2`), sans anneau, cible 44 ; en-tête aligné optiquement sur la marge ; ⇄ centré sur la première ligne du nom. Les écrans MISSION, fin de séance, reprise et repos tranquille reçoivent le même ⋯ |
| **Cadrans** (`ValueDial`) | chiffres d'un cran plus petits (56 / 50 / 42 / 36), ligne de valeur 66, touches 52 |
| **Garde de banc** | le banc impose les insets du téléphone (contrôle des marges de la racine) et vérifie que les actions restent au-dessus de l'indicateur d'accueil — un `SafeAreaProvider` web re-mesurait les insets sur la fenêtre du navigateur (496 px) |
| **Baselines approuvées** | `execution-set-390x844-push-a-e0`, `execution-set-390x844-push-a-e6`, `execution-set-390x844-catch-up-shoulders-e0`, `execution-rest-next-390x844-push-a-e0`, `execution-rest-next-390x844-push-a-e2`, `execution-rest-next-390x844-catch-up-shoulders-e0` — identiques à l'octet aux captures de la planche |

**MUST PRESERVE** : la zone vient du plan (résolveur canonique), jamais choisie par l'écran ; un fait absent n'est pas dessiné (pas de zone connue → pas de fenêtre ; pas de dernière charge → pas de « Dernière ») ; une information une seule fois ; les actions au-dessus de l'indicateur d'accueil ; les cibles de 44 pt au moins.
**MUST NEVER** : réintroduire la cible chiffrée ou la justification sous l'intention ; afficher « La dernière fois » quand le cadran porte déjà cette charge ; une fenêtre de zone écrasée sous 110 ; un glyphe de police pour une icône de geste ; tout ce que §20–§22 interdisent.

## 25. `MISSION-SCREEN-V1` — la séance proposée, avec son BodyMap (2026-10-31)

**Décision de l'opérateur** : gate `DA-01` final, « oui à tout » ; sur la planche MISSION : « go ».

**Ce que c'est** : l'écran MISSION **du produit** (`MissionScreen.tsx`) — « qu'est-ce que je fais maintenant, et pourquoi » — avec le panneau BodyMap de la séance proposée. Gouverné au pixel sur un cadre d'iPhone 390 × 844, jour fixé, missions du labo.

| Champ | Valeur |
|---|---|
| **Statut** | **LOCKED** (2026-10-31, « go ») · monté dans l'app (labo et app connectée) |
| **Les zones** | **dérivées par le serveur** : `mobile_read_models.session_zones` — la zone principale de chaque exercice, dans l'ordre de première apparition, une fois chacune, par le résolveur canonique ; un exercice sans zone connue n'ajoute rien. La mission les transporte (`zones`) ; l'app ne choisit rien |
| **Le panneau** | `BODYMAP-ZONES-V1` (fenêtres égales, trois par ligne au plus), pleine largeur, prend la place restante jusqu'à sa hauteur gouvernée ; non dessiné si une ligne descendrait sous 96 |
| **Une information une fois** | avec le panneau, le sous-titre (« Pecs épaisseur + Delts + Triceps ») et la boîte « On commence par » s'effacent ; « Démarrer » ne répète plus le nom de la séance, déjà en titre. Sans zone connue : l'écran d'avant, intact |
| **Garde de banc** | insets du téléphone contrôlés ; « Démarrer » au-dessus de l'indicateur d'accueil (4 / 4) |
| **Baselines approuvées** | `mission-390x844-catch-up-shoulders`, `mission-390x844-push-a`, `mission-390x844-liss-abs`, `mission-390x844-legs-a` — identiques à l'octet aux captures de la planche |

**MUST PRESERVE** : les zones viennent du serveur, dérivées des exercices ; une zone une fois ; « Démarrer » toujours à l'écran ; la raison du moteur dans ses propres mots.
**MUST NEVER** : un panneau composé par l'écran ; une zone devinée pour un exercice sans zone connue ; un panneau écrasé ; le nom de la séance répété dans l'action ; tout ce que §21 interdit.

### Amendement consommateur — `TODAY-MISSION-COCKPIT-01` (25 novembre 2026)

**Autorité explicite** : « Autoriser le scope, l’amendement et G1 » (24novembre), puis **« ACCEPT des pixels MISSION corrigés présentés le 25 novembre 2026 pour le périmètre sémantique et la composition native Android examinés. »** Reçu exact : `openspec/changes/archive/2026-11-25-today-mission-cockpit/PIXEL_ACCEPTANCE_20261125.json` (puis archive de ce change).

Le seul chemin Today de ConnectedApp MAY employer `MissionCockpitScreen` et le châssis présentatif `MissionCockpitFrame`, avec préparation dépliée dans le même objet et commande applicable visible. `MissionActionHost` conserve les priorités, handlers et gardes. Le consommateur V1, ses quatre baselines et toutes les primitives LOCKED ci-dessus restent conservés à l’octet ; aucune rebaseline ni cinquième onglet.

La nouveauté du modèle est contextualisée comme absence de passage terminé retrouvé dans l’historique retenu, sans conclure que ses muscles n’ont pas été entraînés. La trace du moteur demeure accessible, suffixes partiels conservés ; provenance et fenêtre historique sont explicitement bornées à leur portée réelle. La mention héritée « déjà bien servi » ne devient pas une affirmation scientifique autorisée. Zones uniquement issues du serveur, une fois chacune ; aucune jauge de récupération.

Acceptation limitée aux pixels Android examinés à360/480dp. Grande fonte/reflow LOCKED ne certifient pas une conformité globale ; TalkBack exhaustif et physique non qualifiés. Aucun nouveau master universel, contrat SCI/TIME01, score, asset anatomique, permission DATA ou release n’est approuvé ici.

## 26. `COMPLETE-SCREEN-V1` — la fin de séance, avec les zones travaillées (2026-10-31)

**Décision de l'opérateur** : sur la planche COMPLETE (« Séries par zone » en pastilles → le BodyMap de la séance) : « OK ».

**Ce que c'est** : l'écran de fin de séance **du produit** (`CompleteScreen.tsx`). Il défile sur le téléphone : il est gouverné au pixel dans un cadre **haut** (390 × 2200 / 2000) pour être vu entier, après une séance du labo jouée série par série dans le réducteur (heures fixes).

| Champ | Valeur |
|---|---|
| **Statut** | **LOCKED** (2026-10-31, « OK ») · monté dans l'app |
| **Les zones** | `zonesDone` (`src/ui/bodymap/zonesDone.ts`) : les séries **faites**, comptées par zone principale de l'exercice (règle du relevé serveur), de la plus travaillée à la moins travaillée |
| **Le panneau** | `BODYMAP-ZONES-V1` pleine largeur sous « Séries par zone » ; chaque fenêtre nomme sa zone et son **nombre de séries faites** (« PECTORAUX · 9 ») — un fait de la séance, jamais une intensité ni un effet ; zone hors taxonomie : pas de fenêtre |
| **Le reste de l'écran** | inchangé (records, comparaison à soi-même, programme, registre, prochaine séance) |
| **Baselines approuvées** | `complete-390x2200-push-a`, `complete-390x2000-catch-up-shoulders` — identiques à l'octet aux captures de la planche |

**MUST PRESERVE** : des séries faites, comptées, jamais estimées ; une zone une fois ; tout ce que §21 préserve.
**MUST NEVER** : une intensité, un pourcentage, une couleur graduée par le volume ; une zone devinée ; tout ce que §21 interdit.


## Exception bornée — Carnet de séance R2 (2026-12-15)

Acte CARNET-R2-GO-BUILD-20261215 et change `product-experience-reset`, amendements consolidés A1–A6 admis. Pour les seuls consumers et chemins de son BUILD_SCOPE, la famille `ui/experience` remplace l’obligation esthétique FRAME-C/RECESSED-WINDOW (A1), NUMERIC-READOUT (A2), tokens V1 (A3), consumers Execution/Complete/MISSION (A4), apparence D4 (A5) et compositions locales CP4/G1-A/V2 (A6). Ports, domaines, permissions, temporalité et niveaux de preuve restent souverains.

Remplacements et conditions de retrait : `openspec/changes/archive/2026-12-16-product-experience-reset/CONTRACT_RECONCILIATION.md` et `MIGRATION.csv`. Aucun nouveau consumer core des anciennes présentations ; retrait seulement après zéro consumer restant et préservation explicite des témoins historiques. V1, ses 77 baselines et les candidats V2 restent inchangés. BodyMap, CalibrationRail, marque et SCI ne changent pas. Les autres consumers restent régis par leurs contrats existants.

La palette charbon/objet actif clair/bleu pâle est la direction admise de cette famille. Les ratios effectifs et reflow restent à vérifier. Aucun rendu accepté, baseline nouvelle ou acceptation native/physique n’est déduit du GO BUILD. Les gates pixels avant commit UI, renderer épinglé, CI exacte et release/DATA distinctes restent obligatoires.


## CARNET-R2 — acceptation visuelle scindée du16décembre2026

**ACCEPT_SCOPED**, acte `openspec/changes/archive/2026-12-16-product-experience-reset/I5_VISUAL_ACCEPTANCE_20261216.json`. Ces14références Linux normales constituent la garde des consumers Carnet admis, pas un nouveau master universel. Source48=792add3b230fa0c191c01890bef3031510d2f913e94021e345c5ce6fc353132b etsource49=9b5f563a6be6db6e134afb9491e0adae32462e63410003297c0235c191486609 acceptées. Régénération après acte dansl'imagePlaywright1.63.0-noble épinglée parbc6ab0d6d44ff4826e4cb8c1e6d801e185bfc42bb0753f8e2a30efc70db054c7 ; parité exacte des14SHA PNG.

Les76imageshistoriques restent byte-identiques ; lecontrôle de routeinconnue reste actif. Les deuxvariantes Linux200 sont rejetées etarchivées, jamais promues. Réserves explicites : fonte native2,143 PARTIAL, identité de série simultanée/focus lecteursinconnus, VoiceOver/TalkBack/appareils physiques/compréhension autonome UNKNOWN. Cetteacceptation nequalifie aucunecommande, permission, science, donnée réelle ourelease.

| ID | Pixels CSS | SHA-256 |
|---|---|---|
| `experience-programmes-resume-360` | 360x844 | `4f491a803e17ea4e9eadeaf4bf782bb5a44f708121b0ced9e25f8e993e207ee2` |
| `experience-programmes-resume-480` | 480x844 | `95e15613e024adb1695ea2160f63223a768dc6a9bc6f0236b10080d679f89e99` |
| `experience-entry-ready-360` | 360x844 | `5b24c208d7d0d74732cda545993fe116bd42b2d3817e5bd49135b7373c75192d` |
| `experience-entry-ready-480` | 480x844 | `217c8306425b4f9a423c7cc5be0cf7e0932779c52072f994f5b6a394e162ce6e` |
| `experience-entry-editing-360` | 360x844 | `368a6736ddff9f8bd8d4ec6fb3d4b4b1dbe41075531faea807983b939b0ff5d0` |
| `experience-entry-editing-480` | 480x844 | `f8d9e0fd5c6aa40127152a46218044337c8438e7b00326169aee11f3625978ab` |
| `experience-entry-local-pending-360` | 360x844 | `b5282bc31e338a9e54f756d97a3057ac2875d152348f6fe0b5ffedfc084b6d01` |
| `experience-entry-ack-unread-360` | 360x844 | `3c00107182ea27dbc15268c6ed32bab088f93038549176f8e45918c139d5c6c8` |
| `experience-entry-readback-360` | 360x844 | `56c79b204c621c269ff8b0335c4c91c280463a2a9e262b6becc292d394d08b56` |
| `experience-entry-refused-360` | 360x844 | `0a5cb75b3a0e4ddd3cd8cdade5d6e30eb3588a140a54c02374df54eff86c150d` |
| `experience-structure-360` | 360x844 | `dd4145200d36ba880d838a62f81aa7952c7b7363b291de5f15d4fa94b6ddb9a2` |
| `experience-journal-360` | 360x844 | `64a4880fcd6cace607a057bfd368760b04daf48c2dd1c03966b1016f25de28da` |
| `experience-journal-480` | 480x844 | `312593d90b2c3d6444459aa99a74e65cae3e3173040945d8fe92fd3dbb6f944d` |
| `experience-next-360` | 360x844 | `32fec4ba2a0614408bf448d378240c72c68629ed6751a72b61858f3fa5608df9` |


## CONNECTED-FIRST-USE-L1 - admission fonctionnelle scoped du20 décembre2026

Les16 rendus normaux proposés le19 puis exposés sur le candidat corrigé du20 sont admis par l’opérateur après la formule explicite d’admission et sa réponse « ok go ». Acte `L1-FUNCTIONAL-PIXEL-ACCEPTANCE-20261220`, consigné dans AUTHORIZATION du change `product-integration-first-use`. Source17 `4e717f7d560b965461e689c01cbaf917e4476cd2d7b6954f450c4e1e8d1ed8b9`. Cette admission ne vaut pas approbation artistique générale AUREN/Carnet, personnalisation SCI générale, ni recette physique. Deux séances et sept contextes restent le périmètre L1.

Génération officielle après l’acte dans l’image Playwright1.63.0-noble épinglée, linux/amd64; pixels360/480CSS ×844. Seuls16 nouveaux PNG et leurs métadonnées sont enregistrés;76V1+14Carnet byte-identiques, contrôle route inconnue conservé. Aucun Linux200 ni supplément Journal transformé en nouvelle référence. Le validateur ne crée aucune autorité.

Parité de la première génération avec les candidats admis :15PNG byte-identiques; la bordure du second champ Editing480 varie sur16pixels, au plus1niveau RGB, aucun changement de géométrie/texte/valeur. Les16 comparaisons passent la tolérance couleur déjà en vigueur (threshold0.1,maxDiffPixels0); aucun seuil changé. Les empreintes ci-dessous attestent les octets effectivement générés, pas une identité binaire inventée avec le candidat.

La génération officielle ciblée du contrat (16/16) a ensuite reproduit les16 octets PNG des candidats admis; les SHA du tableau correspondent à cette sortie finale. Le bruit initial reste archivé.

Réserves : catégorie native large observée seulement; reflow/focus exhaustifs, VoiceOver/TalkBack, appareils physiques et compréhension sans assistance UNKNOWN. L’acceptation fonctionnelle ne vaut pas BUILD signé, installation, DATA, OPS, APK, OTA ou release.

| ID | Pixels CSS | SHA-256 |
|---|---|---|
| `first-use-mission-first-use-360` | 360x844 | `af2c3b363e51b1a029e7e7cd2f1df62f00f3706a628f54f8a3bf4a7d2a10d7a0` |
| `first-use-mission-first-use-480` | 480x844 | `b120fa73e6f0fe3c2d544aa337f2bd0d3c6159df7fa018c666519b13babd0089` |
| `first-use-profile-readback-360` | 360x844 | `162f5d8c867ea260e598674902e7f92b6a730b34805545f720d8ffb1a4c84765` |
| `first-use-profile-readback-480` | 480x844 | `03c5b9457c16a1da78942f3040ecf6563b0f093a468a74af623b720c56a7c3b3` |
| `first-use-profile-insufficient-360` | 360x844 | `aceb431256c65c42ad337ea68c35bae17d96473a808d2a726ce050dd00bc41bc` |
| `first-use-profile-insufficient-480` | 480x844 | `98d3f1330274a0d628377c1c704d247c6a3b2f4ca6e164d0cd21c544fad14752` |
| `first-use-preparation-editing-360` | 360x844 | `450d17b96687165fcf716ae5c6c19cbb9dabadedbd34676941e16e259d7f9942` |
| `first-use-preparation-editing-480` | 480x844 | `dbdf222f01bf624b205535934ca126a1d433ee0b33d639d95a1b81b2ebfb511c` |
| `first-use-proposal-ready-360` | 360x844 | `014d6e9735d2b1ee96919f43b0cf5b75cfce602bcee2a744f411b13fd8ec8e28` |
| `first-use-proposal-ready-480` | 480x844 | `c6cefe1e3e8495bbe1c903b6ec0be65522e3f28c9b87fc324bdb82c2f6863cb3` |
| `first-use-proposal-refused-360` | 360x844 | `d7739ef9caed9db4aba193171fb04c6014ff894c31c7985e85e172deedb8d4fa` |
| `first-use-proposal-refused-480` | 480x844 | `00e35eef774a37cb029a114206954c8de3ac2b3d7e8f3246cd36773dbf1b32c4` |
| `first-use-start-unknown-360` | 360x844 | `8460da4f99f34667f2bc7712d1cfa8053530d8c1d64b8667666a3b84ee86d088` |
| `first-use-start-unknown-480` | 480x844 | `143b2baebc8aedad929e656710530805b9cb478f084343b4a59cbdd0b9d4821f` |
| `first-use-read-unavailable-360` | 360x844 | `e847169792a533612c288f89a10604e7de1626a86a2670b9fe4acb0b7e341248` |
| `first-use-read-unavailable-480` | 480x844 | `73d55fc29238d924f31517ab6c648202042afb0232896bcfae75daea02a843bb` |
