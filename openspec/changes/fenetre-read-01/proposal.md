# FENETRE-READ-01 — fenêtre de consultation fondée sur le serveur

## Why
La qualification réelle de l'UPDATE au source179bff73 établit un premier refus422, puis7jEMPTY et14jPARTIAL. Le client utilise Date.now pour until, le producteur exige until<=as_of. Cinq mesures contrôlées montrent une avance appareil d'au moins0,205s ; le parseur canonique reproduit un mécanisme suffisant. La première requête native exacte reste indisponible : ne pas déclarer sa cause exclusive prouvée.

## What Changes
Ajouter server_nowUTC au seul GET propriétaire/auth/me, puis construire les périodes7/14/28j depuis cette observation fraîche, acquise par la lecture propriétaire déjà nécessaire. Conserver les lectures à bornes explicites et la fenêtre réellement demandée. Refuser conservativement une horloge absente, invalide ou une identité remplacée.

## Brainstorming / Options / Risques / Choix retenu
L'observation serveur additive élimine l'horloge locale de cette construction sans changer la science. Soustraire un délai fixe masque la dérive ; affaiblir la borne serveur change une garantie : deux options écartées. Risques : ancien backend sans champ, réponse tardive, concurrence entre périodes/comptes et modifications d'assertions d'identité stricte. Couvrir ces cas sans inventer une date ni forcer une authentification.

## Non-goals
Aucun writer, TIME-01, AuthSession, SQLite, DTO/politiqueSCI, primitive, géométrie, style, copie artistique, dépendance ou budgetSCI modifié. Aucun APK, imagecloud, activation, déploiement, OTA ou DATA réel autorisé.
