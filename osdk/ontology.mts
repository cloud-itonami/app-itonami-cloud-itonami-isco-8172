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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8172 under ADR-2608130100 and ADR-0093.",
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

export const objWoodProcessingBatch = defineObject({
  apiName: "WoodProcessingBatch",
  displayName: "Wood Processing Batch",
  pluralDisplayName: "Wood Processing Batchs",
  description: "A single batch of wood material entering the processing pipeline, tracked through the intake-advise-govern-decide-commit/hold state machine.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    materialType: str(),
    volumeCubicMeters: dbl(),
    intakeTimestamp: ts(),
    currentStage: str(),
    isHold: bool(),
    approvalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDustMeasurement = defineObject({
  apiName: "DustMeasurement",
  displayName: "Dust Measurement",
  pluralDisplayName: "Dust Measurements",
  description: "A telemetry reading of airborne dust concentration at a specific plant zone, used to enforce the occupational safety ceiling invariant.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    zoneId: str(),
    dustLevelMicrograms: dbl(),
    measuredAt: ts(),
    exceedsCeiling: bool(),
    batchId: str(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThroughputProposal = defineObject({
  apiName: "ThroughputProposal",
  displayName: "Throughput Proposal",
  pluralDisplayName: "Throughput Proposals",
  description: "A proposed throughput rate for a processing stage, evaluated against the registered rated capacity ceiling.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    proposedRateUnitsPerHour: dbl(),
    ratedCapacityUnitsPerHour: dbl(),
    proposedAt: ts(),
    isWithinCapacity: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyCeilingRegistry = defineObject({
  apiName: "SafetyCeilingRegistry",
  displayName: "Safety Ceiling Registry",
  pluralDisplayName: "Safety Ceiling Registrys",
  description: "Registered occupational safety and capacity ceilings for a plant zone or equipment line, enforced as hard invariants by the governor.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    zoneId: str(),
    dustCeilingMicrograms: dbl(),
    throughputCeilingUnitsPerHour: dbl(),
    registeredAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHumanApprovalRecord = defineObject({
  apiName: "HumanApprovalRecord",
  displayName: "Human Approval Record",
  pluralDisplayName: "Human Approval Records",
  description: "An audit-ledger entry recording a human sign-off decision, required for blade-proximity operations and blade-change maintenance per Trust Controls.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    approverId: str(),
    decision: str(),
    decidedAt: ts(),
    confidenceAtEscalation: dbl(),
    requiresMandatoryEscalation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantMonitoringRobot = defineObject({
  apiName: "PlantMonitoringRobot",
  displayName: "Plant Monitoring Robot",
  pluralDisplayName: "Plant Monitoring Robots",
  description: "An autonomous robotic agent that executes hardware operations only after governor gating approval; the governor never dispatches hardware directly.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotType: str(),
    currentZoneId: str(),
    lastDispatchTimestamp: ts(),
    isOperational: bool(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsDustMeasurement = defineLink({
  apiName: "batchContainsDustMeasurement",
  one: {
    object: objWoodProcessingBatch,
    metadata: {
      apiName: "dustMeasurements",
      displayName: "dustMeasurements",
      pluralDisplayName: "dustMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDustMeasurement,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchHasThroughputProposal = defineLink({
  apiName: "batchHasThroughputProposal",
  one: {
    object: objWoodProcessingBatch,
    metadata: {
      apiName: "throughputProposals",
      displayName: "throughputProposals",
      pluralDisplayName: "throughputProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThroughputProposal,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkZoneHasSafetyCeiling = defineLink({
  apiName: "zoneHasSafetyCeiling",
  one: {
    object: objSafetyCeilingRegistry,
    metadata: {
      apiName: "dustMeasurements",
      displayName: "dustMeasurements",
      pluralDisplayName: "dustMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDustMeasurement,
    metadata: {
      apiName: "governingRegistry",
      displayName: "governingRegistry",
      pluralDisplayName: "governingRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkGovernorDispatchesRobot = defineLink({
  apiName: "governorDispatchesRobot",
  one: {
    object: objWoodProcessingBatch,
    metadata: {
      apiName: "dispatchedRobots",
      displayName: "dispatchedRobots",
      pluralDisplayName: "dispatchedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantMonitoringRobot,
    metadata: {
      apiName: "governingBatch",
      displayName: "governingBatch",
      pluralDisplayName: "governingBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkApprovalGatesBatch = defineLink({
  apiName: "approvalGatesBatch",
  one: {
    object: objHumanApprovalRecord,
    metadata: {
      apiName: "gatedBatches",
      displayName: "gatedBatches",
      pluralDisplayName: "gatedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWoodProcessingBatch,
    metadata: {
      apiName: "approvingRecord",
      displayName: "approvingRecord",
      pluralDisplayName: "approvingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const actionIntakeWoodProcessingBatch = defineCreateObjectAction({
  objectType: objWoodProcessingBatch,
  apiName: "intake-wood-processing-batch",
  displayName: "Intake Batch",
  description: "Register a new wood processing batch and transition it to the intake state for advisor evaluation.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    materialType: reqStr(),
    volumeCubicMeters: reqDbl(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeThroughputRate = defineCreateObjectAction({
  objectType: objThroughputProposal,
  apiName: "propose-throughput-rate",
  displayName: "Propose Throughput",
  description: "Generate a throughput proposal for a batch, evaluated against the registered rated capacity ceiling.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    proposedRateUnitsPerHour: reqDbl(),
    ratedCapacityUnitsPerHour: reqDbl(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernDustLevelCheck = defineCreateObjectAction({
  objectType: objDustMeasurement,
  apiName: "govern-dust-level-check",
  displayName: "Govern Dust Level",
  description: "Evaluate a dust measurement against the safety ceiling and flag any exceedance for hold.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    zoneId: reqStr(),
    dustLevelMicrograms: reqDbl(),
    measuredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveBladeProximityOperation = defineCreateObjectAction({
  objectType: objHumanApprovalRecord,
  apiName: "approve-blade-proximity-operation",
  displayName: "Approve Blade Proximity",
  description: "Record a mandatory human sign-off for blade-proximity robot operations, always escalated regardless of confidence.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    approverId: reqStr(),
    decision: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchMonitoringRobot = defineCreateObjectAction({
  objectType: objPlantMonitoringRobot,
  apiName: "dispatch-monitoring-robot",
  displayName: "Dispatch Robot",
  description: "Dispatch a plant monitoring robot to execute a gated hardware operation after governor approval.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotType: reqStr(),
    currentZoneId: reqStr(),
    lastDispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
