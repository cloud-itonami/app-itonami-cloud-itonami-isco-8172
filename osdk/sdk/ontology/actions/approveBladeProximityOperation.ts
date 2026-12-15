import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBladeProximityOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approverId: {
      displayName: 'ApproverId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceAtEscalation: {
      displayName: 'ConfidenceAtEscalation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    requiresMandatoryEscalation: {
      displayName: 'RequiresMandatoryEscalation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record a mandatory human sign-off for blade-proximity robot operations, always escalated regardless of confidence.
   */
  export interface Params {
    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly confidenceAtEscalation?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresMandatoryEscalation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a mandatory human sign-off for blade-proximity robot operations, always escalated regardless of confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBladeProximityOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBladeProximityOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a mandatory human sign-off for blade-proximity robot operations, always escalated regardless of confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"double">} [confidenceAtEscalation]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresMandatoryEscalation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBladeProximityOperation extends ActionDefinition<approveBladeProximityOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBladeProximityOperation';
    description: 'Record a mandatory human sign-off for blade-proximity robot operations, always escalated regardless of confidence.';
    displayName: 'Approve Blade Proximity';
    modifiedEntities: {
      HumanApprovalRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBladeProximityOperation.ParamsDefinition;
    rid: 'ri.action.approve-blade-proximity-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-blade-proximity-operation';

    signatures: approveBladeProximityOperation.Signatures;
  };
  apiName: 'approveBladeProximityOperation';
  type: 'action';
  unsanitizedApiName: 'approve-blade-proximity-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBladeProximityOperation: approveBladeProximityOperation = {
  apiName: 'approveBladeProximityOperation',
  type: 'action',
  unsanitizedApiName: 'approve-blade-proximity-operation',
  osdkMetadata: $osdkMetadata,
};
