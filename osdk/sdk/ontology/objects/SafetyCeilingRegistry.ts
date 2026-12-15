import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DustMeasurement } from './DustMeasurement.js';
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

export namespace SafetyCeilingRegistry {
  export type PropertyKeys =
    | 'createdAt'
    | 'dustCeilingMicrograms'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'registeredAt'
    | 'registryId'
    | 'throughputCeilingUnitsPerHour'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneId';

  export interface Links {
    readonly dustMeasurements: DustMeasurement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DustCeilingMicrograms'
     */
    readonly dustCeilingMicrograms: $PropType['double'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThroughputCeilingUnitsPerHour'
     */
    readonly throughputCeilingUnitsPerHour: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafetyCeilingRegistry, SafetyCeilingRegistry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyCeilingRegistry.Props = keyof SafetyCeilingRegistry.Props,
  > = $Osdk.Instance<SafetyCeilingRegistry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyCeilingRegistry.Props = keyof SafetyCeilingRegistry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyCeilingRegistry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyCeilingRegistry';
  primaryKeyApiName: 'registryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyCeilingRegistry.ObjectSet;
    props: SafetyCeilingRegistry.Props;
    linksType: SafetyCeilingRegistry.Links;
    strictProps: SafetyCeilingRegistry.StrictProps;
    requiredProps: 'registryId';
    apiName: 'SafetyCeilingRegistry';
    description: 'Registered occupational safety and capacity ceilings for a plant zone or equipment line, enforced as hard invariants by the governor.';
    displayName: 'Safety Ceiling Registry';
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
      dustMeasurements: $ObjectMetadata.Link<DustMeasurement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'registryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DustCeilingMicrograms'
       */
      dustCeilingMicrograms: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThroughputCeilingUnitsPerHour'
       */
      throughputCeilingUnitsPerHour: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.SafetyCeilingRegistry';
    status: 'ACTIVE';
    titleProperty: 'registryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyCeilingRegistry = {
  type: 'object',
  apiName: 'SafetyCeilingRegistry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'registryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyCeilingRegistry',
  },
} satisfies SafetyCeilingRegistry & { internalDoNotUseMetadata: { rid: string } } as SafetyCeilingRegistry;
