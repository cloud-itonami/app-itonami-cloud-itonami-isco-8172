import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchMonitoringRobot {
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
    currentZoneId: {
      displayName: 'CurrentZoneId';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastDispatchTimestamp: {
      displayName: 'LastDispatchTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotType: {
      displayName: 'RobotType';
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
   * Dispatch a plant monitoring robot to execute a gated hardware operation after governor approval.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentZoneId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastDispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a plant monitoring robot to execute a gated hardware operation after governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchMonitoringRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchMonitoringRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a plant monitoring robot to execute a gated hardware operation after governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentZoneId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastDispatchTimestamp
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchMonitoringRobot extends ActionDefinition<dispatchMonitoringRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchMonitoringRobot';
    description: 'Dispatch a plant monitoring robot to execute a gated hardware operation after governor approval.';
    displayName: 'Dispatch Robot';
    modifiedEntities: {
      PlantMonitoringRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchMonitoringRobot.ParamsDefinition;
    rid: 'ri.action.dispatch-monitoring-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-monitoring-robot';

    signatures: dispatchMonitoringRobot.Signatures;
  };
  apiName: 'dispatchMonitoringRobot';
  type: 'action';
  unsanitizedApiName: 'dispatch-monitoring-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchMonitoringRobot: dispatchMonitoringRobot = {
  apiName: 'dispatchMonitoringRobot',
  type: 'action',
  unsanitizedApiName: 'dispatch-monitoring-robot',
  osdkMetadata: $osdkMetadata,
};
