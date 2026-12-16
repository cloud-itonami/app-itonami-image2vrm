export const REPO_FULL_NAME = "cloud-itonami/app-itonami-image2vrm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-image2vrm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.image2vrmavatardeclaration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiImage2vrm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Image2VRM Avatar Declaration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for declaring, classifying, and auditing photo-to-VRM avatar generation artifacts, their declared capabilities, kotodama specifications, and runtime provenance within the Itonami pla" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "image2vrmAvatarDeclarationToRepositoryAnchor",
    "fromObject": "AvatarDeclaration",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "image2vrmAvatarDeclarationToCanonicalParent",
    "fromObject": "AvatarDeclaration",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/image2vrm-avatar-declaration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AvatarDeclaration": "entityId",
  "DeclaredCapability": "entityId",
  "KotodamaSpec": "entityId",
  "RuntimeArtifact": "entityId",
  "ProvenanceRecord": "entityId",
  "ShaderPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-avatar-declaration": {
    "objectType": "AvatarDeclaration",
    "primaryKey": "entityId"
  },
  "classify-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  },
  "record-provenance-extraction": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "verify-declared-capability": {
    "objectType": "DeclaredCapability",
    "primaryKey": "entityId"
  },
  "audit-runtime-artifact": {
    "objectType": "RuntimeArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
