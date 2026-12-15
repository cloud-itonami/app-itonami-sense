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
  description: "Common governed interface for cloud-itonami/app-itonami-sense under ADR-2608130100 and ADR-0093.",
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

export const objSensorFusionRun = defineObject({
  apiName: "SensorFusionRun",
  displayName: "Sensor Fusion Run",
  pluralDisplayName: "Sensor Fusion Runs",
  description: "A single execution of the sensor-fusion pipeline combining LiDAR, photogrammetry, and IMU data into a fused point cloud.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    sensorCount: int(),
    fusionQualityScore: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPointCloudDataset = defineObject({
  apiName: "PointCloudDataset",
  displayName: "Point Cloud Dataset",
  pluralDisplayName: "Point Cloud Datasets",
  description: "A fused or raw point cloud artifact produced by a sensor fusion run, representing spatial geometry of a building or site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetName: str(),
    pointCount: int(),
    boundingVolumeM3: dbl(),
    acquisitionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingReconstruction = defineObject({
  apiName: "BuildingReconstruction",
  displayName: "Building Reconstruction",
  pluralDisplayName: "Building Reconstructions",
  description: "A 3D mesh or BIM artifact reconstructed from point cloud data, representing the final geometric model of a building.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reconstructionName: str(),
    meshFaceCount: int(),
    structuralAccuracy: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputeModule = defineObject({
  apiName: "ComputeModule",
  displayName: "Compute Module",
  pluralDisplayName: "Compute Modules",
  description: "A Rust WASM compute module registered in the itonami blueprint, responsible for a specific stage of the reconstruction pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    pipelineStage: int(),
    isRegistered: bool(),
    lastBuildTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A record in the itonami blueprint registry mapping a domain slug to its ISIC Rev.5 classification and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainSlug: str(),
    isicRev5Code: str(),
    waveNumber: int(),
    registrationTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommandHandler = defineObject({
  apiName: "CommandHandler",
  displayName: "Command Handler",
  pluralDisplayName: "Command Handlers",
  description: "A registered command handler in the app.ts entrypoint, mapping a CLI command name to its implementation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    hasReadPath: bool(),
    handlerSourceLine: int(),
    lastVerifiedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProducesPointCloud = defineLink({
  apiName: "producesPointCloud",
  one: {
    object: objSensorFusionRun,
    metadata: {
      apiName: "producedDatasets",
      displayName: "producedDatasets",
      pluralDisplayName: "producedDatasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointCloudDataset,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGeneratesReconstruction = defineLink({
  apiName: "generatesReconstruction",
  one: {
    object: objPointCloudDataset,
    metadata: {
      apiName: "reconstructions",
      displayName: "reconstructions",
      pluralDisplayName: "reconstructions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingReconstruction,
    metadata: {
      apiName: "sourceDataset",
      displayName: "sourceDataset",
      pluralDisplayName: "sourceDataset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedByModule = defineLink({
  apiName: "executedByModule",
  one: {
    object: objSensorFusionRun,
    metadata: {
      apiName: "executingModules",
      displayName: "executingModules",
      pluralDisplayName: "executingModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeModule,
    metadata: {
      apiName: "executedRuns",
      displayName: "executedRuns",
      pluralDisplayName: "executedRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegisteredInBlueprint = defineLink({
  apiName: "registeredInBlueprint",
  one: {
    object: objComputeModule,
    metadata: {
      apiName: "registeredEntries",
      displayName: "registeredEntries",
      pluralDisplayName: "registeredEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "containingModule",
      displayName: "containingModule",
      pluralDisplayName: "containingModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandlesCommand = defineLink({
  apiName: "handlesCommand",
  one: {
    object: objCommandHandler,
    metadata: {
      apiName: "handledModules",
      displayName: "handledModules",
      pluralDisplayName: "handledModules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeModule,
    metadata: {
      apiName: "handlingHandler",
      displayName: "handlingHandler",
      pluralDisplayName: "handlingHandler",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveReconstruction = defineCreateObjectAction({
  objectType: objBuildingReconstruction,
  apiName: "approve-reconstruction",
  displayName: "Approve Reconstruction",
  description: "Marks a building reconstruction as approved after structural accuracy review passes threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reconstructionName: reqStr(),
    meshFaceCount: reqInt(),
    structuralAccuracy: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComputeModule = defineCreateObjectAction({
  objectType: objComputeModule,
  apiName: "register-compute-module",
  displayName: "Register Compute Module",
  description: "Registers a WASM compute module in the itonami blueprint registry and links it to its parent blueprint entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    pipelineStage: reqInt(),
    isRegistered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSensorFusion = defineCreateObjectAction({
  objectType: objSensorFusionRun,
  apiName: "initiate-sensor-fusion",
  displayName: "Initiate Sensor Fusion",
  description: "Creates a new sensor fusion run record and associates it with the required compute modules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    sensorCount: reqInt(),
    fusionQualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyHandlerClaim = defineCreateObjectAction({
  objectType: objCommandHandler,
  apiName: "verify-handler-claim",
  displayName: "Verify Handler Claim",
  description: "Runs docs/verify-docs-claims.cljk to re-verify that a command handler's documented behavior matches its implementation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    hasReadPath: reqBool(),
    handlerSourceLine: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistryEntry,
  apiName: "promote-blueprint-entry",
  displayName: "Promote Blueprint Entry",
  description: "Advances a blueprint registry entry to the next wave in the itonami registry rollout.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainSlug: reqStr(),
    isicRev5Code: reqStr(),
    waveNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
