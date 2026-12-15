export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0230" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-023-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nwfpgatheringcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0230" as const;
export const ONTOLOGY_DISPLAY_NAME = "NWFP Gathering Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Back-office coordination ontology for non-wood forest product gathering operations covering harvest logging, field-trip scheduling, sustainability monitoring, and supply procurement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nwfp-gathering-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HarvestRecord": "entityId",
  "FieldOperation": "entityId",
  "SustainabilityConcern": "entityId",
  "SupplyOrder": "entityId",
  "GatheringSite": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-harvest-record": {
    "objectType": "HarvestRecord",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "flag-sustainability-concern": {
    "objectType": "SustainabilityConcern",
    "primaryKey": "entityId"
  },
  "order-supplies": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "verify-site-quota": {
    "objectType": "GatheringSite",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
