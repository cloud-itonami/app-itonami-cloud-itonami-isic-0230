import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarvestRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    harvestLocation: {
      displayName: 'HarvestLocation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    harvestTimestamp: {
      displayName: 'HarvestTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loggedByOperator: {
      displayName: 'LoggedByOperator';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    speciesCode: {
      displayName: 'SpeciesCode';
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
   * Proposes a new harvest record entry with species, quantity, and location data. This is a proposal only and does not directly modify field data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestLocation: ActionParam.PrimitiveType<'string'>;

    readonly harvestTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loggedByOperator?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly speciesCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a new harvest record entry with species, quantity, and location data. This is a proposal only and does not directly modify field data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarvestRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarvestRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a new harvest record entry with species, quantity, and location data. This is a proposal only and does not directly modify field data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} harvestLocation
 * @param {ActionParam.PrimitiveType<"timestamp">} [harvestTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [loggedByOperator]
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"string">} speciesCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logHarvestRecord extends ActionDefinition<logHarvestRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarvestRecord';
    description: 'Proposes a new harvest record entry with species, quantity, and location data. This is a proposal only and does not directly modify field data.';
    displayName: 'Log Harvest Record';
    modifiedEntities: {
      HarvestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarvestRecord.ParamsDefinition;
    rid: 'ri.action.log-harvest-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harvest-record';

    signatures: logHarvestRecord.Signatures;
  };
  apiName: 'logHarvestRecord';
  type: 'action';
  unsanitizedApiName: 'log-harvest-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarvestRecord: logHarvestRecord = {
  apiName: 'logHarvestRecord',
  type: 'action',
  unsanitizedApiName: 'log-harvest-record',
  osdkMetadata: $osdkMetadata,
};
