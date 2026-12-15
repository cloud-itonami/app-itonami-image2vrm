import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-image2vrm under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAvatarDeclaration = defineObject({
  apiName: "AvatarDeclaration",
  displayName: "Avatar Declaration",
  pluralDisplayName: "Avatar Declarations",
  description: "A declared intent or specification for an avatar-generation system, as recorded in blueprint.edn or README.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    declarationName: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    declaredCapabilities: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeArtifact = defineObject({
  apiName: "RuntimeArtifact",
  displayName: "Runtime Artifact",
  pluralDisplayName: "Runtime Artifacts",
  description: "An actual executable or renderable file present in the repository (HTML, WASM, JS, Svelte component).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    artifactKind: str(),
    byteSize: int(),
    lineCount: int(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "A record of where a file or artifact was extracted from, including source repo, revision, and extraction metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepo: str(),
    sourceRevision: str(),
    sourcePath: str(),
    fileCount: int(),
    totalBytes: int(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclaredCapability = defineObject({
  apiName: "DeclaredCapability",
  displayName: "Declared Capability",
  pluralDisplayName: "Declared Capabilitys",
  description: "A specific capability claimed by an avatar declaration (e.g. photo-to-VRM conversion, WebGPU rendering, speech synthesis).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    capabilityDescription: str(),
    isVerified: bool(),
    verificationNote: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama Specification",
  pluralDisplayName: "Kotodama Specifications",
  description: "A kotodama.jsonld specification describing an autonomous character persona, its behavior, and data sources.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    language: str(),
    dataSources: str(),
    autonomyLevel: str(),
    specPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShaderPipeline = defineObject({
  apiName: "ShaderPipeline",
  displayName: "Shader Pipeline",
  pluralDisplayName: "Shader Pipelines",
  description: "A declared or implemented rendering pipeline specification including shader types, morph targets, bones, and spring-bone chains.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    morphTargetCount: int(),
    boneCount: int(),
    springBoneChainCount: int(),
    assetLibrarySize: int(),
    isImplemented: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclaresCapability = defineLink({
  apiName: "declaresCapability",
  one: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "declaredCapabilitiesViaDeclaresCapability",
      displayName: "declaredCapabilitiesViaDeclaresCapability",
      pluralDisplayName: "declaredCapabilitiesViaDeclaresCapability",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeclaredCapability,
    metadata: {
      apiName: "declaringDeclaration",
      displayName: "declaringDeclaration",
      pluralDisplayName: "declaringDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsArtifact = defineLink({
  apiName: "containsArtifact",
  one: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "runtimeArtifacts",
      displayName: "runtimeArtifacts",
      pluralDisplayName: "runtimeArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeArtifact,
    metadata: {
      apiName: "containingDeclaration",
      displayName: "containingDeclaration",
      pluralDisplayName: "containingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExtractedFrom = defineLink({
  apiName: "extractedFrom",
  one: {
    object: objRuntimeArtifact,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvenanceRecord,
    metadata: {
      apiName: "extractedArtifacts",
      displayName: "extractedArtifacts",
      pluralDisplayName: "extractedArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecifiesCharacter = defineLink({
  apiName: "specifiesCharacter",
  one: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "kotodamaSpecs",
      displayName: "kotodamaSpecs",
      pluralDisplayName: "kotodamaSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "specifyingDeclaration",
      displayName: "specifyingDeclaration",
      pluralDisplayName: "specifyingDeclaration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresPipeline = defineLink({
  apiName: "declaresPipeline",
  one: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "shaderPipelines",
      displayName: "shaderPipelines",
      pluralDisplayName: "shaderPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShaderPipeline,
    metadata: {
      apiName: "declaringPipeline",
      displayName: "declaringPipeline",
      pluralDisplayName: "declaringPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAvatarDeclaration = defineCreateObjectAction({
  objectType: objAvatarDeclaration,
  apiName: "register-avatar-declaration",
  displayName: "Register Avatar Declaration",
  description: "Create a new avatar declaration record from blueprint.edn or README.edn metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    declarationName: reqStr(),
    isicRev5Code: reqStr(),
    domainSlug: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDeclaredCapability = defineCreateObjectAction({
  objectType: objDeclaredCapability,
  apiName: "verify-declared-capability",
  displayName: "Verify Declared Capability",
  description: "Mark a declared capability as verified or unverified based on runtime artifact inspection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    capabilityDescription: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordProvenanceExtraction = defineCreateObjectAction({
  objectType: objProvenanceRecord,
  apiName: "record-provenance-extraction",
  displayName: "Record Provenance Extraction",
  description: "Log a file extraction event from a source repository revision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepo: reqStr(),
    sourceRevision: reqStr(),
    sourcePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditRuntimeArtifact = defineCreateObjectAction({
  objectType: objRuntimeArtifact,
  apiName: "audit-runtime-artifact",
  displayName: "Audit Runtime Artifact",
  description: "Inspect a runtime artifact and flag discrepancies between declared and actual behavior.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    artifactKind: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyKotodamaSpec = defineCreateObjectAction({
  objectType: objKotodamaSpec,
  apiName: "classify-kotodama-spec",
  displayName: "Classify Kotodama Spec",
  description: "Assign an autonomy level and data-source classification to a kotodama specification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    language: reqStr(),
    dataSources: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
