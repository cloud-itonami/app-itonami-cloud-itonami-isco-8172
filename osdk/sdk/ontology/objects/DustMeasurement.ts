import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WoodProcessingBatch } from './WoodProcessingBatch.js';
import type { SafetyCeilingRegistry } from './SafetyCeilingRegistry.js';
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

export namespace DustMeasurement {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'dustLevelMicrograms'
    | 'egressPermitted'
    | 'exceedsCeiling'
    | 'executionMode'
    | 'governanceStatus'
    | 'measuredAt'
    | 'measurementId'
    | 'registryId'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneId';

  export interface Links {
    readonly governingRegistry: $SingleLinkAccessor<SafetyCeilingRegistry>;
    readonly parentBatch: $SingleLinkAccessor<WoodProcessingBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DustLevelMicrograms'
     */
    readonly dustLevelMicrograms: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExceedsCeiling'
     */
    readonly exceedsCeiling: $PropType['boolean'] | undefined;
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
     *   display name: 'MeasuredAt'
     */
    readonly measuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'] | undefined;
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
     *   display name: 'ZoneId'
     */
    readonly zoneId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DustMeasurement, DustMeasurement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DustMeasurement.Props = keyof DustMeasurement.Props,
  > = $Osdk.Instance<DustMeasurement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DustMeasurement.Props = keyof DustMeasurement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DustMeasurement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DustMeasurement';
  primaryKeyApiName: 'measurementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DustMeasurement.ObjectSet;
    props: DustMeasurement.Props;
    linksType: DustMeasurement.Links;
    strictProps: DustMeasurement.StrictProps;
    requiredProps: 'measurementId';
    apiName: 'DustMeasurement';
    description: 'A telemetry reading of airborne dust concentration at a specific plant zone, used to enforce the occupational safety ceiling invariant.';
    displayName: 'Dust Measurement';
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
      governingRegistry: $ObjectMetadata.Link<SafetyCeilingRegistry, false>;
      parentBatch: $ObjectMetadata.Link<WoodProcessingBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'measurementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DustLevelMicrograms'
       */
      dustLevelMicrograms: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExceedsCeiling'
       */
      exceedsCeiling: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MeasuredAt'
       */
      measuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ZoneId'
       */
      zoneId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DustMeasurement';
    status: 'ACTIVE';
    titleProperty: 'measurementId';
    type: 'object';
    visibility: undefined;
  };
}

export const DustMeasurement = {
  type: 'object',
  apiName: 'DustMeasurement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'measurementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DustMeasurement',
  },
} satisfies DustMeasurement & { internalDoNotUseMetadata: { rid: string } } as DustMeasurement;
