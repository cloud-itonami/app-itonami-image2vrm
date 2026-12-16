<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-image2vrm — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-image2vrm-v1`
- **Display Name**: Image2VRM Avatar Declaration Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `image2vrmAvatarDeclarationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `image2vrmAvatarDeclarationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AvatarDeclaration` (PK: `entityId`) — A formal declaration of a VTuber avatar identity, including its character name, visual style, and declared capabilities for autonomous operation.
- `DeclaredCapability` (PK: `entityId`) — A specific capability asserted by an avatar declaration, such as speech synthesis, firehose consumption, or WebGPU shader execution.
- `KotodamaSpec` (PK: `entityId`) — A structured specification (kotodama.jsonld) describing the linguistic, behavioral, and interaction model of an avatar character.
- `RuntimeArtifact` (PK: `entityId`) — An artifact produced during avatar runtime execution, including shader pipelines, asset bundles, and rendered output metadata.
- `ProvenanceRecord` (PK: `entityId`) — A record tracing the origin, extraction, and transformation history of an avatar declaration or runtime artifact.
- `ShaderPipeline` (PK: `entityId`) — A declared WebGPU shader pipeline configuration including MToon, PBR, and custom material definitions for avatar rendering.
