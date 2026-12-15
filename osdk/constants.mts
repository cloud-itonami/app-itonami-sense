export const REPO_FULL_NAME = "cloud-itonami/app-itonami-sense" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-sense-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sensesensorfusionreconstruction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSense" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sense — Sensor-Fusion 3D Building Reconstruction" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the etzhayyim sense pipeline: sensor fusion, point-cloud processing, and 3D building reconstruction artifacts governed by the itonami blueprint registry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sense-sensor-fusion-reconstruction-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SensorFusionRun": "entityId",
  "PointCloudDataset": "entityId",
  "BuildingReconstruction": "entityId",
  "ComputeModule": "entityId",
  "BlueprintRegistryEntry": "entityId",
  "CommandHandler": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-reconstruction": {
    "objectType": "BuildingReconstruction",
    "primaryKey": "entityId"
  },
  "register-compute-module": {
    "objectType": "ComputeModule",
    "primaryKey": "entityId"
  },
  "initiate-sensor-fusion": {
    "objectType": "SensorFusionRun",
    "primaryKey": "entityId"
  },
  "verify-handler-claim": {
    "objectType": "CommandHandler",
    "primaryKey": "entityId"
  },
  "promote-blueprint-entry": {
    "objectType": "BlueprintRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
