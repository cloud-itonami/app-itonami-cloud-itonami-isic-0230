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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0230 under ADR-2608130100 and ADR-0093.",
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

export const objHarvestRecord = defineObject({
  apiName: "HarvestRecord",
  displayName: "Harvest Record",
  pluralDisplayName: "Harvest Records",
  description: "An append-only log entry capturing quantity, species, and location data for a single NWFP gathering event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    speciesCode: str(),
    quantityKg: dbl(),
    harvestLocation: str(),
    harvestTimestamp: ts(),
    loggedByOperator: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A proposed gathering trip that coordinates crew logistics, site assignment, and scheduling for NWFP collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationStatus: str(),
    scheduledDate: ts(),
    assignedSite: str(),
    crewSize: int(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSustainabilityConcern = defineObject({
  apiName: "SustainabilityConcern",
  displayName: "Sustainability Concern",
  pluralDisplayName: "Sustainability Concerns",
  description: "A flagged issue regarding over-harvesting, protected-species risk, or ecological impact that always escalates to human authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    affectedSpeciesCode: str(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A procurement proposal for equipment, permits, or consumable supplies needed for NWFP gathering operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderStatus: str(),
    itemDescription: str(),
    estimatedCostYen: dbl(),
    requestedDate: ts(),
    linkedOperationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGatheringSite = defineObject({
  apiName: "GatheringSite",
  displayName: "Gathering Site",
  pluralDisplayName: "Gathering Sites",
  description: "A forest or woodland area with independently verified permitted harvest quotas, serving as the geographic anchor for NWFP operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    permittedQuotaKg: dbl(),
    currentHarvestKg: dbl(),
    lastQuotaCheck: ts(),
    isProtectedArea: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record of every governance decision, proposal, or escalation made by the coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    governorDecision: str(),
    recordedTimestamp: ts(),
    actorIdentity: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHarvestRecordForSite = defineLink({
  apiName: "harvestRecordForSite",
  one: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecords",
      displayName: "harvestRecords",
      pluralDisplayName: "harvestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGatheringSite,
    metadata: {
      apiName: "gatheringSite",
      displayName: "gatheringSite",
      pluralDisplayName: "gatheringSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldOperationAtSite = defineLink({
  apiName: "fieldOperationAtSite",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperations",
      displayName: "fieldOperations",
      pluralDisplayName: "fieldOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGatheringSite,
    metadata: {
      apiName: "gatheringSiteRef2",
      displayName: "gatheringSiteRef2",
      pluralDisplayName: "gatheringSiteRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSustainabilityConcernForOperation = defineLink({
  apiName: "sustainabilityConcernForOperation",
  one: {
    object: objSustainabilityConcern,
    metadata: {
      apiName: "sustainabilityConcerns",
      displayName: "sustainabilityConcerns",
      pluralDisplayName: "sustainabilityConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperation",
      displayName: "fieldOperation",
      pluralDisplayName: "fieldOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderForOperation = defineLink({
  apiName: "supplyOrderForOperation",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "fieldOperationRef4",
      displayName: "fieldOperationRef4",
      pluralDisplayName: "fieldOperationRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForHarvestRecord = defineLink({
  apiName: "auditEntryForHarvestRecord",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHarvestRecord,
    metadata: {
      apiName: "harvestRecord",
      displayName: "harvestRecord",
      pluralDisplayName: "harvestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogHarvestRecord = defineCreateObjectAction({
  objectType: objHarvestRecord,
  apiName: "log-harvest-record",
  displayName: "Log Harvest Record",
  description: "Proposes a new harvest record entry with species, quantity, and location data. This is a proposal only and does not directly modify field data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    speciesCode: reqStr(),
    quantityKg: reqDbl(),
    harvestLocation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Proposes scheduling of a gathering trip including site assignment, crew size, and date. Requires Governor approval before confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationStatus: reqStr(),
    scheduledDate: reqTs(),
    assignedSite: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSustainabilityConcern = defineCreateObjectAction({
  objectType: objSustainabilityConcern,
  apiName: "flag-sustainability-concern",
  displayName: "Flag Sustainability Concern",
  description: "Raises a sustainability concern regarding over-harvest or protected-species risk. Always escalates to human authority regardless of Governor verdict.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    affectedSpeciesCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionOrderSupplies = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "order-supplies",
  displayName: "Order Supplies",
  description: "Proposes procurement of equipment, permit fees, or consumables needed for a field operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderStatus: reqStr(),
    itemDescription: reqStr(),
    estimatedCostYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySiteQuota = defineCreateObjectAction({
  objectType: objGatheringSite,
  apiName: "verify-site-quota",
  displayName: "Verify Site Quota",
  description: "Triggers a re-verification of the site's permitted harvest quota against cumulative logged harvests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    permittedQuotaKg: reqDbl(),
    currentHarvestKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable record to the governance audit ledger capturing a decision, proposal, or escalation event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    governorDecision: reqStr(),
    recordedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
