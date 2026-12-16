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

export const objMercuryContract = defineObject({
  apiName: "MercuryContract",
  displayName: "Mercury Contract",
  pluralDisplayName: "Mercury Contracts",
  description: "A provider-neutral monetary-intermediation contract artifact bound to the Mercury adapter domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    reviewStatus: str(),
    reviewedAt: ts(),
    isApproved: bool(),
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

export const objSecurityBoundary = defineObject({
  apiName: "SecurityBoundary",
  displayName: "Security Boundary",
  pluralDisplayName: "Security Boundarys",
  description: "A governed security boundary artifact enforcing egress and credential isolation within the Mercury adapter domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    violationCount: int(),
    lastEscalatedAt: ts(),
    isActive: bool(),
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

export const objMigrationStep = defineObject({
  apiName: "MigrationStep",
  displayName: "Migration Step",
  pluralDisplayName: "Migration Steps",
  description: "A discrete, ordered step in the Mercury adapter migration workflow tracked via docs/migration.md.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepOrder: int(),
    stepDescription: str(),
    isCompleted: bool(),
    completedAt: ts(),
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

export const objSecretPolicy = defineObject({
  apiName: "SecretPolicy",
  displayName: "Secret Policy",
  pluralDisplayName: "Secret Policys",
  description: "A policy artifact governing the prohibition of browser credentials, Stripe keys, Mercury credentials, account/routing numbers, statements, or identity documents in this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    violationCount: int(),
    enforcementEnabled: bool(),
    lastResetAt: ts(),
    policyDigest: str(),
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

export const objIntegrationGuide = defineObject({
  apiName: "IntegrationGuide",
  displayName: "Integration Guide",
  pluralDisplayName: "Integration Guides",
  description: "A secret-free integration guidance artifact published for downstream consumers of the Mercury adapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guideVersion: str(),
    isPublished: bool(),
    publishedAt: ts(),
    targetAudience: str(),
    contentDigest: str(),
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

export const linkMercuryContractHasSecurityBoundary = defineLink({
  apiName: "mercuryContractHasSecurityBoundary",
  one: {
    object: objMercuryContract,
    metadata: {
      apiName: "securityBoundaries",
      displayName: "securityBoundaries",
      pluralDisplayName: "securityBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "governingContract",
      displayName: "governingContract",
      pluralDisplayName: "governingContract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecurityBoundaryEnforcesSecretPolicy = defineLink({
  apiName: "securityBoundaryEnforcesSecretPolicy",
  one: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "enforcedPolicies",
      displayName: "enforcedPolicies",
      pluralDisplayName: "enforcedPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretPolicy,
    metadata: {
      apiName: "enforcingBoundary",
      displayName: "enforcingBoundary",
      pluralDisplayName: "enforcingBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationStepReferencesContract = defineLink({
  apiName: "migrationStepReferencesContract",
  one: {
    object: objMigrationStep,
    metadata: {
      apiName: "referencedContracts",
      displayName: "referencedContracts",
      pluralDisplayName: "referencedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMercuryContract,
    metadata: {
      apiName: "referencingStep",
      displayName: "referencingStep",
      pluralDisplayName: "referencingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationStepProducesIntegrationGuide = defineLink({
  apiName: "migrationStepProducesIntegrationGuide",
  one: {
    object: objMigrationStep,
    metadata: {
      apiName: "producedGuides",
      displayName: "producedGuides",
      pluralDisplayName: "producedGuides",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrationGuide,
    metadata: {
      apiName: "producingStep",
      displayName: "producingStep",
      pluralDisplayName: "producingStep",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecretPolicyViolatedByBoundary = defineLink({
  apiName: "secretPolicyViolatedByBoundary",
  one: {
    object: objSecretPolicy,
    metadata: {
      apiName: "violatingBoundaries",
      displayName: "violatingBoundaries",
      pluralDisplayName: "violatingBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "violatedPolicy",
      displayName: "violatedPolicy",
      pluralDisplayName: "violatedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mercuryAdapterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mercuryAdapterGovernedRecords",
      displayName: "mercuryAdapterGovernedRecords",
      pluralDisplayName: "mercuryAdapterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMercuryContract,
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
  apiName: "mercuryAdapterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mercuryAdapterDomainItems",
      displayName: "mercuryAdapterDomainItems",
      pluralDisplayName: "mercuryAdapterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMercuryContract,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionReviewMercuryContract = defineCreateObjectAction({
  objectType: objMercuryContract,
  apiName: "review-mercury-contract",
  displayName: "Review Mercury Contract",
  description: "Initiates or completes a formal review of a Mercury contract artifact, updating review status and approval state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    reviewStatus: reqStr(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateBoundaryViolation = defineCreateObjectAction({
  objectType: objSecurityBoundary,
  apiName: "escalate-boundary-violation",
  displayName: "Escalate Boundary Violation",
  description: "Records and escalates a security boundary violation, incrementing the violation count and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryName: reqStr(),
    violationCount: reqInt(),
    lastEscalatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishIntegrationGuide = defineCreateObjectAction({
  objectType: objIntegrationGuide,
  apiName: "publish-integration-guide",
  displayName: "Publish Integration Guide",
  description: "Marks an integration guide as published, recording the publication timestamp and making it available to downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guideVersion: reqStr(),
    isPublished: reqBool(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResetSecretPolicyCount = defineCreateObjectAction({
  objectType: objSecretPolicy,
  apiName: "reset-secret-policy-count",
  displayName: "Reset Secret Policy Count",
  description: "Resets the violation count on a secret policy after remediation has been verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    violationCount: reqInt(),
    enforcementEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteMigrationStep = defineCreateObjectAction({
  objectType: objMigrationStep,
  apiName: "complete-migration-step",
  displayName: "Complete Migration Step",
  description: "Marks a migration step as completed, recording the completion timestamp and advancing the migration workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stepOrder: reqInt(),
    stepDescription: reqStr(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
