import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAvatarDeclaration = defineObject({
  apiName: "AvatarDeclaration",
  displayName: "Avatar Declaration",
  pluralDisplayName: "Avatar Declarations",
  description: "A formal declaration of a VTuber avatar identity, including its character name, visual style, and declared capabilities for autonomous operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    characterName: str(),
    declarationVersion: str(),
    isAutonomous: bool(),
    declaredAt: ts(),
    sourceRevision: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeclaredCapability = defineObject({
  apiName: "DeclaredCapability",
  displayName: "Declared Capability",
  pluralDisplayName: "Declared Capabilitys",
  description: "A specific capability asserted by an avatar declaration, such as speech synthesis, firehose consumption, or WebGPU shader execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityName: str(),
    capabilityCategory: str(),
    isVerified: bool(),
    verificationDigest: str(),
    declaredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaSpec = defineObject({
  apiName: "KotodamaSpec",
  displayName: "Kotodama Specification",
  pluralDisplayName: "Kotodama Specifications",
  description: "A structured specification (kotodama.jsonld) describing the linguistic, behavioral, and interaction model of an avatar character.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    languageCode: str(),
    interactionModel: str(),
    hasSpeechOutput: bool(),
    classifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeArtifact = defineObject({
  apiName: "RuntimeArtifact",
  displayName: "Runtime Artifact",
  pluralDisplayName: "Runtime Artifacts",
  description: "An artifact produced during avatar runtime execution, including shader pipelines, asset bundles, and rendered output metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    assetCount: int(),
    morphTargetCount: int(),
    boneChainCount: int(),
    producedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvenanceRecord = defineObject({
  apiName: "ProvenanceRecord",
  displayName: "Provenance Record",
  pluralDisplayName: "Provenance Records",
  description: "A record tracing the origin, extraction, and transformation history of an avatar declaration or runtime artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceRepository: str(),
    sourceRevision: str(),
    fileCount: int(),
    byteSize: int(),
    extractedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShaderPipeline = defineObject({
  apiName: "ShaderPipeline",
  displayName: "Shader Pipeline",
  pluralDisplayName: "Shader Pipelines",
  description: "A declared WebGPU shader pipeline configuration including MToon, PBR, and custom material definitions for avatar rendering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    shaderCount: int(),
    usesMtoon: bool(),
    usesPbr: bool(),
    configuredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAvatarHasCapability = defineLink({
  apiName: "avatarHasCapability",
  one: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "capabilities",
      displayName: "capabilities",
      pluralDisplayName: "capabilities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeclaredCapability,
    metadata: {
      apiName: "declaringAvatar",
      displayName: "declaringAvatar",
      pluralDisplayName: "declaringAvatar",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAvatarHasKotodamaSpec = defineLink({
  apiName: "avatarHasKotodamaSpec",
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
      apiName: "declaringAvatar",
      displayName: "declaringAvatar",
      pluralDisplayName: "declaringAvatar",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaSpecClassifiesArtifact = defineLink({
  apiName: "kotodamaSpecClassifiesArtifact",
  one: {
    object: objKotodamaSpec,
    metadata: {
      apiName: "classifiedArtifacts",
      displayName: "classifiedArtifacts",
      pluralDisplayName: "classifiedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeArtifact,
    metadata: {
      apiName: "classifyingSpec",
      displayName: "classifyingSpec",
      pluralDisplayName: "classifyingSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuntimeArtifactHasProvenance = defineLink({
  apiName: "runtimeArtifactHasProvenance",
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
      apiName: "originatingArtifact",
      displayName: "originatingArtifact",
      pluralDisplayName: "originatingArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuntimeArtifactUsesShaderPipeline = defineLink({
  apiName: "runtimeArtifactUsesShaderPipeline",
  one: {
    object: objRuntimeArtifact,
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
      apiName: "usedByArtifacts",
      displayName: "usedByArtifacts",
      pluralDisplayName: "usedByArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "image2vrmAvatarDeclarationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "image2vrmAvatarDeclarationGovernedRecords",
      displayName: "image2vrmAvatarDeclarationGovernedRecords",
      pluralDisplayName: "image2vrmAvatarDeclarationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "image2vrmAvatarDeclarationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "image2vrmAvatarDeclarationDomainItems",
      displayName: "image2vrmAvatarDeclarationDomainItems",
      pluralDisplayName: "image2vrmAvatarDeclarationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAvatarDeclaration,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterAvatarDeclaration = defineCreateObjectAction({
  objectType: objAvatarDeclaration,
  apiName: "register-avatar-declaration",
  displayName: "Register Avatar Declaration",
  description: "Registers a new avatar declaration with character identity, autonomy flag, and source revision provenance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    characterName: reqStr(),
    declarationVersion: reqStr(),
    isAutonomous: reqBool(),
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
  displayName: "Classify Kotodama Specification",
  description: "Classifies a kotodama.jsonld specification by language, interaction model, and speech capability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    languageCode: reqStr(),
    interactionModel: reqStr(),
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
  description: "Records the extraction provenance including source repository, revision, file count, and byte size.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceRepository: reqStr(),
    sourceRevision: reqStr(),
    fileCount: reqInt(),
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
  description: "Verifies a declared capability against runtime evidence and produces a verification digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityName: reqStr(),
    capabilityCategory: reqStr(),
    isVerified: reqBool(),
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
  description: "Audits a runtime artifact for compliance with declared execution mode and shader pipeline constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    assetCount: reqInt(),
    morphTargetCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
