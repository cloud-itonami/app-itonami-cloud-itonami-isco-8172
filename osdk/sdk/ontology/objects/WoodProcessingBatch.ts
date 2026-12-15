import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DustMeasurement } from './DustMeasurement.js';
import type { ThroughputProposal } from './ThroughputProposal.js';
import type { PlantMonitoringRobot } from './PlantMonitoringRobot.js';
import type { HumanApprovalRecord } from './HumanApprovalRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WoodProcessingBatch {
  export type PropertyKeys =
    | 'approvalId'
    | 'batchId'
    | 'createdAt'
    | 'currentStage'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'isHold'
    | 'materialType'
    | 'updatedAt'
    | 'validationDigest'
    | 'volumeCubicMeters';

  export interface Links {
    readonly approvingRecord: $SingleLinkAccessor<HumanApprovalRecord>;
    readonly dispatchedRobots: PlantMonitoringRobot.ObjectSet;
    readonly dustMeasurements: DustMeasurement.ObjectSet;
    readonly throughputProposals: ThroughputProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalId'
     */
    readonly approvalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentStage'
     */
    readonly currentStage: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHold'
     */
    readonly isHold: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VolumeCubicMeters'
     */
    readonly volumeCubicMeters: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WoodProcessingBatch, WoodProcessingBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WoodProcessingBatch.Props = keyof WoodProcessingBatch.Props,
  > = $Osdk.Instance<WoodProcessingBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WoodProcessingBatch.Props = keyof WoodProcessingBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WoodProcessingBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WoodProcessingBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WoodProcessingBatch.ObjectSet;
    props: WoodProcessingBatch.Props;
    linksType: WoodProcessingBatch.Links;
    strictProps: WoodProcessingBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'WoodProcessingBatch';
    description: 'A single batch of wood material entering the processing pipeline, tracked through the intake-advise-govern-decide-commit/hold state machine.';
    displayName: 'Wood Processing Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      approvingRecord: $ObjectMetadata.Link<HumanApprovalRecord, false>;
      dispatchedRobots: $ObjectMetadata.Link<PlantMonitoringRobot, true>;
      dustMeasurements: $ObjectMetadata.Link<DustMeasurement, true>;
      throughputProposals: $ObjectMetadata.Link<ThroughputProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalId'
       */
      approvalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentStage'
       */
      currentStage: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHold'
       */
      isHold: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VolumeCubicMeters'
       */
      volumeCubicMeters: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.WoodProcessingBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const WoodProcessingBatch = {
  type: 'object',
  apiName: 'WoodProcessingBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WoodProcessingBatch',
  },
} satisfies WoodProcessingBatch & { internalDoNotUseMetadata: { rid: string } } as WoodProcessingBatch;
