export const REPO_FULL_NAME = "cloud-itonami/app-itonami-image2vrm" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-image2vrm-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.image2vrmavatardeclaration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiImage2vrm" as const;
export const ONTOLOGY_DISPLAY_NAME = "Image2VRM Avatar Declaration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking declared avatar-generation systems, their claimed capabilities, actual runtime artifacts, and provenance within the itonami image2vrm project." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "RuntimeArtifact": "entityId",
  "ProvenanceRecord": "entityId",
  "DeclaredCapability": "entityId",
  "KotodamaSpec": "entityId",
  "ShaderPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-avatar-declaration": {
    "objectType": "AvatarDeclaration",
    "primaryKey": "entityId"
  },
  "verify-declared-capability": {
    "objectType": "DeclaredCapability",
    "primaryKey": "entityId"
  },
  "record-provenance-extraction": {
    "objectType": "ProvenanceRecord",
    "primaryKey": "entityId"
  },
  "audit-runtime-artifact": {
    "objectType": "RuntimeArtifact",
    "primaryKey": "entityId"
  },
  "classify-kotodama-spec": {
    "objectType": "KotodamaSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
