import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySiteQuota {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentHarvestKg: {
      displayName: 'CurrentHarvestKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isProtectedArea: {
      displayName: 'IsProtectedArea';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastQuotaCheck: {
      displayName: 'LastQuotaCheck';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    permittedQuotaKg: {
      displayName: 'PermittedQuotaKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    siteName: {
      displayName: 'SiteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Triggers a re-verification of the site's permitted harvest quota against cumulative logged harvests.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentHarvestKg: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProtectedArea?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastQuotaCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly permittedQuotaKg: ActionParam.PrimitiveType<'double'>;

    readonly siteName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a re-verification of the site's permitted harvest quota against cumulative logged harvests.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySiteQuota.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySiteQuota.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a re-verification of the site's permitted harvest quota against cumulative logged harvests.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentHarvestKg
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isProtectedArea]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastQuotaCheck]
 * @param {ActionParam.PrimitiveType<"double">} permittedQuotaKg
 * @param {ActionParam.PrimitiveType<"string">} siteName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifySiteQuota extends ActionDefinition<verifySiteQuota.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySiteQuota';
    description: "Triggers a re-verification of the site's permitted harvest quota against cumulative logged harvests.";
    displayName: 'Verify Site Quota';
    modifiedEntities: {
      GatheringSite: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySiteQuota.ParamsDefinition;
    rid: 'ri.action.verify-site-quota';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-site-quota';

    signatures: verifySiteQuota.Signatures;
  };
  apiName: 'verifySiteQuota';
  type: 'action';
  unsanitizedApiName: 'verify-site-quota';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySiteQuota: verifySiteQuota = {
  apiName: 'verifySiteQuota',
  type: 'action',
  unsanitizedApiName: 'verify-site-quota',
  osdkMetadata: $osdkMetadata,
};
