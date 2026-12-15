import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSustainabilityConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedSpeciesCode: {
      displayName: 'AffectedSpeciesCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    concernType: {
      displayName: 'ConcernType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    flaggedTimestamp: {
      displayName: 'FlaggedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Raises a sustainability concern regarding over-harvest or protected-species risk. Always escalates to human authority regardless of Governor verdict.
   */
  export interface Params {
    readonly affectedSpeciesCode: ActionParam.PrimitiveType<'string'>;

    readonly concernType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flaggedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raises a sustainability concern regarding over-harvest or protected-species risk. Always escalates to human authority regardless of Governor verdict.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSustainabilityConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSustainabilityConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raises a sustainability concern regarding over-harvest or protected-species risk. Always escalates to human authority regardless of Governor verdict.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedSpeciesCode
 * @param {ActionParam.PrimitiveType<"string">} concernType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [flaggedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSustainabilityConcern extends ActionDefinition<flagSustainabilityConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSustainabilityConcern';
    description: 'Raises a sustainability concern regarding over-harvest or protected-species risk. Always escalates to human authority regardless of Governor verdict.';
    displayName: 'Flag Sustainability Concern';
    modifiedEntities: {
      SustainabilityConcern: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSustainabilityConcern.ParamsDefinition;
    rid: 'ri.action.flag-sustainability-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-sustainability-concern';

    signatures: flagSustainabilityConcern.Signatures;
  };
  apiName: 'flagSustainabilityConcern';
  type: 'action';
  unsanitizedApiName: 'flag-sustainability-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSustainabilityConcern: flagSustainabilityConcern = {
  apiName: 'flagSustainabilityConcern',
  type: 'action',
  unsanitizedApiName: 'flag-sustainability-concern',
  osdkMetadata: $osdkMetadata,
};
