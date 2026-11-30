# Revue indépendante —30novembre2026

Relecteur frais release_v3_final_review, diff entier des cinq chemins+docs, lecture seule et sans accès OVH. Six Important corrigés dans une seule passe ; aucun Critical établi. Le verdict initial HOLD et les témoins ne sont pas effacés.

1. Downgrade : le candidat aux pins SCI réconciliés exigev3 avant acquisition ; les candidats réellement historiques conserventv2.
2. Première lecture : la requêtev3 sélectionne immédiatement le lecteur FD strict pour la politique, sans ouverture bloquante/lecture legacy préalable.
3. Fichiers : les deux feuilles restent ouvertes jusqu'à la revalidation commune des identités, bindings et ACL, y compris remplacement de config pendant la lecture du profil.
4. Types : comparaison JSONv3 préservant bool/int/float pour les deux santés, les identités et les champs de la politique. V2 inchangé.
5. Fraîcheur : les deux reçus sont réévalués avec une unique heure finale et ordre des timestamps contrôlé ; un contrôle trop long refuse.
6. Génération : empreinte runtime_generation_sha256 du conteneur/StartedAt et des PID/start_ticks réellement acquis de nginx, conservée sousv3 et comparée avant/après. Ce n'est pas une nouvelle identité scientifique.

RED indépendant des corrections :14échecs/129succès. GREEN :143succès, logs REVIEW_RED.log et REVIEW_GREEN.log conservés sous garde privée. Le broad final et la CI restent distincts ; aucun succès de merge revendiqué ici.

## Minor différés, sans correction opportuniste

- La projection des variables SCI Docker acquiert leurs valeurs dans la sortie temporaire privée bornée avant refus, alors qu'un marqueur suffirait. Aucune valeur n'est sérialisée vers SSH.
- Les JSON administrateur root utilisent last-wins en présence de clés doubles. La requête/autorité privée n'est pas issue d'HTTP ; les réponses HTTP/SSH utilisent déjà le parseur sans doublons. Aucun durcissement supplémentaire implicite dans cette passe.
- Une phrase du plan appelle5f6 la source runtime épinglée.5f6 est le parent de développement ; la source réellement épinglée par tous les pins/code est4abe.

## Décisions et coûts conservés

Le commit commun proposé conserve la cohérence des deux adaptateurs mais porte un diff de travail plus long jusqu'à livraison. Le préfixe SCI Docker doit être vide ; l'autorité enfant provient du lanceur/config attestés, donc aucune inspection indépendante de son environnement n'est revendiquée. Les tests Mac injectent seulement le seamACL absent de cette distribution Python ; qualification ACL Linux attend CI puis l'acte OPS réel. Le risque est relevéCI_INFRA au-delà du tierISOLATED imprimé par le script, au coût d'un sweep borné supplémentaire. Ce sweep est interrompu sur le blocage de scope connu, sans verdictPASS ; il devra être rejoué après le GO exact du sixième chemin.

Hors revue de ce GO : environnement privé du processus enfant, installation réelle des collecteurs/actes root, qualification du routage/runtime réel et distribution. Les laisser aux autorités dédiées conserve ces qualifications enHOLD.

## Blocage restant de livraison

Le test tests/test_qa_delivery_pipeline.py:78 attend encore l'ancienne sourceb8fc. Le fichier est hors des cinq chemins autorisés. Aucun changement de cette assertion, aucun commit/push/PR ou contournement n'est effectué. Le delta exact est BUILD_AMENDMENT_PIPELINE_TEST.md ; il doit être autorisé avant la suite.

## Levée du blocage de scope

Le GO opérateur complémentaire30novembre autorise le test pipeline exact déjà proposé par cette revue. Témoin RED reproduit et seule assertion remplacée ;311tests pipeline/collecteur/réseau passent. Aucun nouveau module produit ni nouvelle correction non relue. Les six Important restent couverts par leurs RED→GREEN et les trois Minor restent différés.

## Tier réconcilié avant publication

La relecture de .check-policy.json corrige le relèvement initialCI_INFRA : aucune surface CI/dépendance n’est touchée. ISOLATED est relevéSHARED_CODE pour les consommateursREL03 ; broad complet et CI protégée globale inchangés. Le full local lent a été stoppé selon CLAUDE§1, sansPASS revendiqué. Cette décision de vérification est documentée ; elle ne modifie aucun code relu, garde ou politique.
