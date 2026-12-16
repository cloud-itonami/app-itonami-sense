import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPointCloudDataset = defineObject({
  apiName: "PointCloudDataset",
  displayName: "Point Cloud Dataset",
  pluralDisplayName: "Point Cloud Datasets",
  description: "A LiDAR or photogrammetric point cloud capture used as input to sensor-fusion reconstruction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    captureTimestamp: ts(),
    sensorType: str(),
    pointCount: int(),
    spatialResolutionMeters: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSensorFusionRun = defineObject({
  apiName: "SensorFusionRun",
  displayName: "Sensor Fusion Run",
  pluralDisplayName: "Sensor Fusion Runs",
  description: "An orchestrated execution of multi-sensor fusion producing a 3D reconstruction artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startedAt: ts(),
    completedAt: ts(),
    reconstructionQualityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingReconstruction = defineObject({
  apiName: "BuildingReconstruction",
  displayName: "Building Reconstruction",
  pluralDisplayName: "Building Reconstructions",
  description: "A 3D geometric model of a building produced by a sensor-fusion run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reconstructedAt: ts(),
    buildingHeightMeters: dbl(),
    floorCount: int(),
    isicRev5Code: str(),
    validationPassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputeModule = defineObject({
  apiName: "ComputeModule",
  displayName: "Compute Module",
  pluralDisplayName: "Compute Modules",
  description: "A WASM-based compute module registered in the Itonami sense pipeline for processing sensor data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    registeredAt: ts(),
    moduleVersion: str(),
    isActive: bool(),
    memoryLimitMb: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommandHandler = defineObject({
  apiName: "CommandHandler",
  displayName: "Command Handler",
  pluralDisplayName: "Command Handlers",
  description: "A registered handler that processes a specific command within the Itonami sense application runtime.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    commandName: str(),
    handlerVersion: str(),
    readPathActive: bool(),
    claimVerified: bool(),
    lastInvokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistryEntry = defineObject({
  apiName: "BlueprintRegistryEntry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A catalog entry in the Itonami blueprint registry describing a domain blueprint and its ISIC classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    promotedAt: ts(),
    promotionApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFusionRunConsumesDataset = defineLink({
  apiName: "fusionRunConsumesDataset",
  one: {
    object: objSensorFusionRun,
    metadata: {
      apiName: "consumedDatasets",
      displayName: "consumedDatasets",
      pluralDisplayName: "consumedDatasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointCloudDataset,
    metadata: {
      apiName: "fusionRuns",
      displayName: "fusionRuns",
      pluralDisplayName: "fusionRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFusionRunProducesReconstruction = defineLink({
  apiName: "fusionRunProducesReconstruction",
  one: {
    object: objSensorFusionRun,
    metadata: {
      apiName: "producedReconstructions",
      displayName: "producedReconstructions",
      pluralDisplayName: "producedReconstructions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingReconstruction,
    metadata: {
      apiName: "fusionRuns",
      displayName: "fusionRuns",
      pluralDisplayName: "fusionRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComputeModuleAssignedToHandler = defineLink({
  apiName: "computeModuleAssignedToHandler",
  one: {
    object: objComputeModule,
    metadata: {
      apiName: "assignedHandlers",
      displayName: "assignedHandlers",
      pluralDisplayName: "assignedHandlers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommandHandler,
    metadata: {
      apiName: "computeModules",
      displayName: "computeModules",
      pluralDisplayName: "computeModules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandlerProcessesFusionRun = defineLink({
  apiName: "handlerProcessesFusionRun",
  one: {
    object: objCommandHandler,
    metadata: {
      apiName: "processedRuns",
      displayName: "processedRuns",
      pluralDisplayName: "processedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSensorFusionRun,
    metadata: {
      apiName: "handlers",
      displayName: "handlers",
      pluralDisplayName: "handlers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryCoversReconstruction = defineLink({
  apiName: "registryEntryCoversReconstruction",
  one: {
    object: objBlueprintRegistryEntry,
    metadata: {
      apiName: "coveredReconstructions",
      displayName: "coveredReconstructions",
      pluralDisplayName: "coveredReconstructions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingReconstruction,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiSenseReconstructionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSenseReconstructionGovernedRecords",
      displayName: "itonamiSenseReconstructionGovernedRecords",
      pluralDisplayName: "itonamiSenseReconstructionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointCloudDataset,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiSenseReconstructionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSenseReconstructionDomainItems",
      displayName: "itonamiSenseReconstructionDomainItems",
      pluralDisplayName: "itonamiSenseReconstructionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPointCloudDataset,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateSensorFusion = defineCreateObjectAction({
  objectType: objSensorFusionRun,
  apiName: "initiate-sensor-fusion",
  displayName: "Initiate Sensor Fusion",
  description: "Creates a new sensor fusion run from one or more point cloud datasets, setting execution mode and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    reconstructionQualityScore: reqDbl(),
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
  description: "Registers a new WASM compute module in the Itonami sense pipeline with version, memory limits, and activation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    registeredAt: reqTs(),
    moduleVersion: reqStr(),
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
  description: "Verifies the integrity claim of a command handler, updating the claimVerified property and recording verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    commandName: reqStr(),
    handlerVersion: reqStr(),
    readPathActive: reqBool(),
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
  description: "Promotes a blueprint registry entry to the active catalog, setting the promotionApproved flag and recording the promotion timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveReconstruction = defineCreateObjectAction({
  objectType: objBuildingReconstruction,
  apiName: "approve-reconstruction",
  displayName: "Approve Reconstruction",
  description: "Approves a building reconstruction artifact, confirming validationPassed status and enabling downstream ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reconstructedAt: reqTs(),
    buildingHeightMeters: reqDbl(),
    floorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
