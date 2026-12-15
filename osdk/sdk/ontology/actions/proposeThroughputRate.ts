import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeThroughputRate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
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
    isWithinCapacity: {
      displayName: 'IsWithinCapacity';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedRateUnitsPerHour: {
      displayName: 'ProposedRateUnitsPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ratedCapacityUnitsPerHour: {
      displayName: 'RatedCapacityUnitsPerHour';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Generate a throughput proposal for a batch, evaluated against the registered rated capacity ceiling.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWithinCapacity?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedRateUnitsPerHour: ActionParam.PrimitiveType<'double'>;

    readonly ratedCapacityUnitsPerHour: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a throughput proposal for a batch, evaluated against the registered rated capacity ceiling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeThroughputRate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeThroughputRate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a throughput proposal for a batch, evaluated against the registered rated capacity ceiling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWithinCapacity]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"double">} proposedRateUnitsPerHour
 * @param {ActionParam.PrimitiveType<"double">} ratedCapacityUnitsPerHour
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeThroughputRate extends ActionDefinition<proposeThroughputRate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeThroughputRate';
    description: 'Generate a throughput proposal for a batch, evaluated against the registered rated capacity ceiling.';
    displayName: 'Propose Throughput';
    modifiedEntities: {
      ThroughputProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeThroughputRate.ParamsDefinition;
    rid: 'ri.action.propose-throughput-rate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-throughput-rate';

    signatures: proposeThroughputRate.Signatures;
  };
  apiName: 'proposeThroughputRate';
  type: 'action';
  unsanitizedApiName: 'propose-throughput-rate';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeThroughputRate: proposeThroughputRate = {
  apiName: 'proposeThroughputRate',
  type: 'action',
  unsanitizedApiName: 'propose-throughput-rate',
  osdkMetadata: $osdkMetadata,
};
