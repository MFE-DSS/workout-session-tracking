# I5 — contre-exemple Journal (16 décembre 2026)

Scope R2 déjà autorisé : `PlanV3JournalScreen.tsx` et `planV3History.test.ts`. Aucun amendement DM-01 ni changement de domaine.

Observation native : S1 porte une observation et S2 aucune observation. Le consumer rend « Non renseignée / Réalisation non confirmée » puis « Fait serveur conservé » pour S2. `sync=server` identifie ici l'autorité du snapshot, pas l'existence du fait.

Options / risques / choix : conserver le libellé trompeur est rejeté ; modifier currentSetFactV3 est hors scope ; projection pure locale `unrecorded` uniquement lorsque sync=server et observation absente. Une observation existante, même incomplète ou de valeur zéro, conserve sa qualification. Aucun droit ni callback modifié.

RED puis GREEN et broad affecté ; nouveau manifeste et témoins natifs. Les preuves précédentes restent historiques. Aucun commit tant que les autres gates I5 restent ouvertes.
