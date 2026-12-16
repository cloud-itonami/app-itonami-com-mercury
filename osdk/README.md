<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-com-mercury — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-com-mercury-v1`
- **Display Name**: Mercury Adapter Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mercuryAdapterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mercuryAdapterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `MercuryContract` (PK: `entityId`) — A provider-neutral monetary-intermediation contract artifact bound to the Mercury adapter domain.
- `SecurityBoundary` (PK: `entityId`) — A governed security boundary artifact enforcing egress and credential isolation within the Mercury adapter domain.
- `MigrationStep` (PK: `entityId`) — A discrete, ordered step in the Mercury adapter migration workflow tracked via docs/migration.md.
- `SecretPolicy` (PK: `entityId`) — A policy artifact governing the prohibition of browser credentials, Stripe keys, Mercury credentials, account/routing numbers, statements, or identity documents in this repository.
- `IntegrationGuide` (PK: `entityId`) — A secret-free integration guidance artifact published for downstream consumers of the Mercury adapter.
