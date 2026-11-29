# Autorisations distinctes —29novembre2026

| Décision | État | Référence |
|---|---|---|
| Préparation native précise | AUTORISÉE | Mandat opérateur DA-READINESS-01 reçu le29novembre2026. |
| G1 artistique | ACQUIS UNIQUEMENT | Reçu G1_ACCEPTANCE_20261125.json, inchangé. |
| Admission SCI descriptive | ACQUISE | docs/science/sci-readiness-01/ADMISSION.md, D1–D5/D4. |
| Producteur QA synthétique | ACTIVÉ / qualification bornée | SCI-ACTIVATE-QA-01, source4abe0c1c/image30ce094f. |
| GO BUILD natif | **ACCORDÉ le29novembre2026** | Réponse opérateur « GO » au scope du29novembre et paquet de décision8fichiers. |
| Pixels ConnectedApp | **ACCEPTED_SCOPED le29novembre2026** | Acte explicite DA_READINESS_01_OPERATOR_PIXELS_20261129 ; six planches et20empreintes figées, réserves conservées. |
| Commit/push/merge produit | NON EXÉCUTÉS | Après GO et gates, GOV-MERGE-01 sans nouveau GO MERGE routinier. |
| DATA réel/pilote externe/release | NON ACCORDÉS ICI | Aucun APK, OTA, Store ou infrastructure. |

La formule de BUILD_SCOPE était préparatoire. L’acte natif reçu ci-dessous clôt ce seul GO ; le reçu G1 historique reste intact et les pixels restent en attente.

Référence d’intégrité de la pièce jointe et de la préparation : docs/design/da-readiness-01/native/SOURCE_PINS.json. Les sauvegardes, comptes, mots de passe et tokens opérationnels ne font pas partie du change.

## Acte natif reçu

Réponse « GO » reçue après demande explicite du GO natif. Scope SHA256 `b1f51053ff7349e4d5def2a7cb98779b313521d35a3828b03088835635e7cd03`. Le texte préparatoire précédent et le reçu G1 restent historiques ; seule cette décision autorise apply des20chemins proposés, sans pixels/OTA/DATA/infra.

## Acte pixels reçu

Décision opérateur : « ACCEPT — Native UI pixels, scoped. » Comparaison au parent4abe0c1c, manifeste produit`f9c22bb0fc815b7b7b27fc1ad3408e0f1685bbd4bcaf1bbb9260a2a43f265371`. [Acte et empreintes](PIXEL_ACCEPTANCE_20261129.json). L’opérateur autorise commit, PR, CI exacte, GOV-MERGE-01 et closeout conditionnels. Aucun GO DATA/RELEASE, APK/OTA/déploiement ni qualification physique. Cette décision supplante les seuls statuts PIXELS_PENDING historiques de la préparation ; le scope/G1 d’origine n’est pas réécrit.
