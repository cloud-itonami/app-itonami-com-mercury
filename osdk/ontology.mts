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
  description: "Common governed interface for cloud-itonami/app-itonami-com-mercury under ADR-2608130100 and ADR-0093.",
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

export const objMercuryContract = defineObject({
  apiName: "MercuryContract",
  displayName: "Mercury Contract",
  pluralDisplayName: "Mercury Contracts",
  description: "A reverse-domain contract artifact governing Mercury-facing integration boundaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractVersion: str(),
    boundaryScope: str(),
    isActive: bool(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecurityBoundary = defineObject({
  apiName: "SecurityBoundary",
  displayName: "Security Boundary",
  pluralDisplayName: "Security Boundarys",
  description: "A defined security boundary that restricts secret and credential flow between repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryName: str(),
    enforcementLevel: str(),
    forbiddenPatterns: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrationGuide = defineObject({
  apiName: "IntegrationGuide",
  displayName: "Integration Guide",
  pluralDisplayName: "Integration Guides",
  description: "A secret-free integration guidance document for provider-neutral monetary-intermediation workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guideTitle: str(),
    targetRepository: str(),
    wordCount: int(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationStep = defineObject({
  apiName: "MigrationStep",
  displayName: "Migration Step",
  pluralDisplayName: "Migration Steps",
  description: "A discrete step in the migration process from legacy Mercury integration to the reverse-domain adapter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stepOrder: int(),
    stepDescription: str(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecretPolicy = defineObject({
  apiName: "SecretPolicy",
  displayName: "Secret Policy",
  pluralDisplayName: "Secret Policys",
  description: "A policy defining which categories of secrets and credentials are prohibited from this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    prohibitedCategories: str(),
    isEnforced: bool(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGovernsBoundary = defineLink({
  apiName: "governsBoundary",
  one: {
    object: objMercuryContract,
    metadata: {
      apiName: "governingContracts",
      displayName: "governingContracts",
      pluralDisplayName: "governingContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "governedBoundaries",
      displayName: "governedBoundaries",
      pluralDisplayName: "governedBoundaries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesGuide = defineLink({
  apiName: "referencesGuide",
  one: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "referencingBoundaries",
      displayName: "referencingBoundaries",
      pluralDisplayName: "referencingBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrationGuide,
    metadata: {
      apiName: "referencedGuides",
      displayName: "referencedGuides",
      pluralDisplayName: "referencedGuides",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracksMigration = defineLink({
  apiName: "tracksMigration",
  one: {
    object: objIntegrationGuide,
    metadata: {
      apiName: "trackingGuides",
      displayName: "trackingGuides",
      pluralDisplayName: "trackingGuides",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationStep,
    metadata: {
      apiName: "migrationSteps",
      displayName: "migrationSteps",
      pluralDisplayName: "migrationSteps",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEnforcesPolicy = defineLink({
  apiName: "enforcesPolicy",
  one: {
    object: objSecurityBoundary,
    metadata: {
      apiName: "enforcingBoundaries",
      displayName: "enforcingBoundaries",
      pluralDisplayName: "enforcingBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSecretPolicy,
    metadata: {
      apiName: "enforcedPolicies",
      displayName: "enforcedPolicies",
      pluralDisplayName: "enforcedPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReviewMercuryContract = defineCreateObjectAction({
  objectType: objMercuryContract,
  apiName: "review-mercury-contract",
  displayName: "Review Mercury Contract",
  description: "Updates the lastReviewedAt timestamp and re-validates the contract against current security boundaries.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractVersion: reqStr(),
    boundaryScope: reqStr(),
    isActive: reqBool(),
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
  description: "Increments the enforcement level and logs a violation event for the specified security boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryName: reqStr(),
    enforcementLevel: reqStr(),
    forbiddenPatterns: reqStr(),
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
  description: "Marks a migration step as completed and records the completion timestamp.",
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

export const actionResetSecretPolicyCount = defineCreateObjectAction({
  objectType: objSecretPolicy,
  apiName: "reset-secret-policy-count",
  displayName: "Reset Secret Policy Violation Count",
  description: "Resets the violationCount to zero after a remediation cycle has been verified.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    prohibitedCategories: reqStr(),
    isEnforced: reqBool(),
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
  description: "Sets the publishedAt timestamp and activates the integration guide for downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guideTitle: reqStr(),
    targetRepository: reqStr(),
    wordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
