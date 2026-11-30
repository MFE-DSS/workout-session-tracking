# Design — autorité de consultation

## Contrat additif
GET/api/mobile/v1/auth/me reste propriétaire, no-store et read-only. id/username sont inchangés. server_now est une chaîne UTC Z de résolution milliseconde, émise par datetime.now(UTC) avec timespec=milliseconds lors de cette réponse. Cette nouvelle observation déclarée peut précéder le prélèvement physique de0–999µs ; elle ne décrit aucun événement historique. Ne pas modifier _me ni les réponses login/refresh. Aucun secret, token, ancre persistée ou identité supplémentaire.

## Consommateur
Conserver read(window) et ses bornes exactes. Ajouter readPeriod(days), days appartenant à7/14/28 : capturer la génération d'authentification, lire/auth/me sous l'autorisation existante, valider id positif sûr et server_now (UTC valide,40caractères maximum), puis construire until=server_now normalisé et from=until-days*86400000. Date.now et les ancres TIME-01 ne participent pas. Une observation reçue plus fine que la milliseconde est inconnue, jamais arrondie côté client ; les zéros fractionnaires équivalents sont admis. Les deux bornes echoed sont associées exactement à la demande, sans comparaison limitée à Date.parse.
La nouvelle méthode renvoie {outcome,window}, window nullable si aucune fenêtre n'a été établie. Pour une identité remplacée, cancelled sans fenêtre. Une réponse SCI est décodée contre le propriétaire et la fenêtre ainsi construits. Une erreur garde son statut existant ; horloge absente/invalide => unknown sans lecture SCI. Une fenêtre explicite ne passe pas par cette nouvelle construction.

## Fraîcheur
L'observation est acquise à chaque nouvelle demande de période, non réutilisée entre demandes, comptes ou processus. Borne de lecture propriétaire10s, égale au timeout de transport existant ; mesurer aussi le temps monotone écoulé et refuser une réponse après cette borne ou une discontinuité. Aucune dérivation d'heure murale depuis une durée monotone. Revérifier génération et délai au moment effectif de l’envoi, après une éventuelle autorisation lente ; le GET SCI utilise retryUnauthorized=false. Aucun refresh forcé, délai arbitraire soustrait ou rejeu SCI automatique. Si l'horloge serveur recule ensuite, le refus SCI reste autoritaire.

## Ressource et écran
refreshPeriod conserve la même séquence/génération, la lecture précédente et son ancienne fenêtre. requested reçoit seulement la fenêtre effectivement établie par le client. Sans autorité, requested reste null ; aucune date locale fabriquée. Une réponse tardive d'une période ou d'un compte précédent ne remplace pas l'état courant. L'ancien refresh(window) reste compatible. Le Host demande une période, sans nouveau rendu, texte, style ou géométrie.

## Compatibilité et preuves
L'ajout/auth/me est ignoré par les anciens clients. Les nouveaux clients sur l'ancien backend conservent unknown, pas un faux résultat. La preuve native du nouveau candidat doit utiliser un banc ConnectedApp local distinct du QA signé, données synthétiques, sans accord d'horloges artificiel. Une indisponibilité du banc conserve explicitement cette limite ; aucun nouveau binaire ni OTA pour la contourner. Le déploiement backend sera distinct après livraison du code.
