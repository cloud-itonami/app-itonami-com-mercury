export const REPO_FULL_NAME = "cloud-itonami/app-itonami-com-mercury" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-com-mercury-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mercuryadapter" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiComMercury" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mercury Adapter Ontology" as const;
export const ONTOLOGY_SUMMARY = "Reverse-domain ontology for Mercury-facing monetary-intermediation contracts, security boundaries, and secret-free integration guidance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mercury-adapter-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MercuryContract": "entityId",
  "SecurityBoundary": "entityId",
  "IntegrationGuide": "entityId",
  "MigrationStep": "entityId",
  "SecretPolicy": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "review-mercury-contract": {
    "objectType": "MercuryContract",
    "primaryKey": "entityId"
  },
  "escalate-boundary-violation": {
    "objectType": "SecurityBoundary",
    "primaryKey": "entityId"
  },
  "complete-migration-step": {
    "objectType": "MigrationStep",
    "primaryKey": "entityId"
  },
  "reset-secret-policy-count": {
    "objectType": "SecretPolicy",
    "primaryKey": "entityId"
  },
  "publish-integration-guide": {
    "objectType": "IntegrationGuide",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
