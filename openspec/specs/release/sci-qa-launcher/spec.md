# release/sci-qa-launcher Specification

## Purpose
Admit an explicitly configured, privately pinned and qualified SCI runtime to the existing supervised QA backend while preserving disabled defaults and separate operational release authority.

## Requirements

### Requirement: Explicit qualified SCI runtime binding
The QA launcher SHALL remain SCI-disabled by default and SHALL accept only an explicitly validated private descriptor bound to the actual image source, trusted runtime profile, resource limits and independently controlled digest.

#### Scenario: Ambient flags or absent descriptor
- **WHEN** ambient SCI flags exist without an admitted explicit descriptor
- **THEN** the launcher does not forward those flags

#### Scenario: Invalid descriptor
- **WHEN** a path, digest, source, qualification or trust requirement fails
- **THEN** configuration is refused without ambient fallback
