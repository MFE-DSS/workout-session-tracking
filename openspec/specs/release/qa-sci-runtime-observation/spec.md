# release/qa-sci-runtime-observation Specification

## Purpose
Définir une attestation REL-03 versionnée du runtime OVH QA, avec autorités indépendantes, provenance de santé explicite, fichiers fiables et frontières distinctes de livraison, opération et publication.

## Requirements

### Requirement: Independently distinguish release verdicts
La qualification SHALL distinguer compatibilité technique source/binaire/API, admission par la chaîne de distribution et recette physique. Aucun PASS CI ne vaut publication ou recette.

#### Scenario: Matching native fingerprint but refused runtime attestation
- **WHEN** le fingerprint et le décodeur correspondent mais la topologie OVH n'est pas admise par l'observateur
- **THEN** la compatibilité reste bornée et la distribution reste HOLD sans contourner l'observateur

### Requirement: Version the current runtime observation explicitly
Le futur profil SHALL rester fermé et versionné, lié aux seuls image/source/configuration/profil admis et montages exacts. Le contrat v2 SHALL conserver ses refus et autorités.

#### Scenario: Additional writable or unadmitted mount
- **WHEN** un volume, chemin, UID/GID ou droit ne correspond pas à la politique administrateur attestée
- **THEN** la release est refusée même si l'API publique répond

### Requirement: Preserve health provenance without invented Docker health
Une absence de Docker Health SHALL rester explicite et ne MUST NOT devenir healthy. Le profil proposé SHALL exiger la preuve HTTPS réelle de santé transport et d'identité, la route chargée et sa cohérence avant/après.

#### Scenario: Docker health absent and HTTP evidence missing
- **WHEN** Docker Health est null et la preuve HTTPS est absente, périmée ou incompatible
- **THEN** le profil n'est pas admis et aucun verdict healthy n'est fabriqué

### Requirement: Separate technical operational and publication authority
Le GO technique SHALL rester distinct de l'installation du collecteur, du rafraîchissement des attestations root et de l'approbation humaine du run de publication.

#### Scenario: Only technical amendment approved
- **WHEN** l'opérateur autorise les adaptateurs et tests mais pas l'opération OVH ni la publication
- **THEN** seuls code/tests/revue/CI/livraison gouvernée progressent, sans mutation distante ni OTA

### Requirement: Acquire bounded trusted file evidence under version three
Le collecteurv3 SHALL attester les octets des seules feuilles config/profil épinglées, leurs parents, UID/GID, modes, liens et absence d'ACL non admise, avec FD ancrés et revalidation de namespace. Aucun contenu ni environnement brut ne SHALL être exposé. Les variables SCI ambiantes Docker SHALL être absentes ; le lanceur immuable attesté et le descripteur privé restent les autorités des flags enfant.

#### Scenario: Source or namespace replacement during acquisition
- **WHEN** digest, permissions, ACL, lien, identité FD ou binding de parent diffère, ou l'inspection nécessaire est indisponible
- **THEN** le collecteur refuse au lieu de retourner une preuve partielle de succès

#### Scenario: Exact absent Docker health with independent authorities
- **WHEN** le runtime exact sans DockerHealth fournit toutes les preuves fichiers, image, source, réseau, writer, activation, routage et les doubles lectures HTTPS concordantes
- **THEN** v3 admet uniquement ce profil avec docker_health null explicite, sans produire health healthy ni changer la sémantiquev2

### Requirement: Admit only the exact version-four operational tuple
The observer client and host collector SHALL support policy/request/observation4.0.0 exclusively for the source, image, configuration, profile and three mounts pinned in FENETRE-QA-ATTEST-01 BUILD_AMENDMENT.md. All version-three file, resource, identity, network, freshness and independent HTTPS guards SHALL apply unchanged. v2 and v3 SHALL retain their complete policies, refusals and rollback usability.

#### Scenario: Exact prospective version-four synthetic proof
- **WHEN** a synthetic paired collector/client proof matches every closed v4 authority and independent check
- **THEN** the contract accepts the synthetic proof without declaring the actual QA deployed or attested

#### Scenario: Divergence or downgrade
- **WHEN** any authority, permission, health, timestamp, identity or version differs, including an old request for the new tuple
- **THEN** admission fails without changing v2/v3 or falling back to another contract

#### Scenario: Health absent
- **WHEN** State.Health is absent or null
- **THEN** no healthy status is invented and v4 requires explicit null provenance plus independent HTTPS and operational checks before admission

#### Scenario: Technical authorization only
- **WHEN** code and tests pass all delivery gates
- **THEN** no collector is installed, no root act changes and no QA, SCI, DATA or release operation occurs without separate authority
