export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8172" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-817-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.woodprocessingisco8172" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8172" as const;
export const ONTOLOGY_DISPLAY_NAME = "Wood Processing Plant Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8172 wood processing plant operations, governing dust-level and throughput safety invariants through a langgraph state machine with human-approval interrupts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/wood-processing-isco-8172-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WoodProcessingBatch": "batchId",
  "DustMeasurement": "measurementId",
  "ThroughputProposal": "proposalId",
  "SafetyCeilingRegistry": "registryId",
  "HumanApprovalRecord": "approvalId",
  "PlantMonitoringRobot": "robotId"
} as const;
export const ACTION_BINDINGS = {
  "intake-wood-processing-batch": {
    "objectType": "WoodProcessingBatch",
    "primaryKey": "batchId"
  },
  "propose-throughput-rate": {
    "objectType": "ThroughputProposal",
    "primaryKey": "proposalId"
  },
  "govern-dust-level-check": {
    "objectType": "DustMeasurement",
    "primaryKey": "measurementId"
  },
  "approve-blade-proximity-operation": {
    "objectType": "HumanApprovalRecord",
    "primaryKey": "approvalId"
  },
  "dispatch-monitoring-robot": {
    "objectType": "PlantMonitoringRobot",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
