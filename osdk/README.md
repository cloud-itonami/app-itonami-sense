<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sense — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sense-v1`
- **Display Name**: Itonami Sense — Sensor-Fusion 3D Building Reconstruction
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiSenseReconstructionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiSenseReconstructionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PointCloudDataset` (PK: `entityId`) — A LiDAR or photogrammetric point cloud capture used as input to sensor-fusion reconstruction.
- `SensorFusionRun` (PK: `entityId`) — An orchestrated execution of multi-sensor fusion producing a 3D reconstruction artifact.
- `BuildingReconstruction` (PK: `entityId`) — A 3D geometric model of a building produced by a sensor-fusion run.
- `ComputeModule` (PK: `entityId`) — A WASM-based compute module registered in the Itonami sense pipeline for processing sensor data.
- `CommandHandler` (PK: `entityId`) — A registered handler that processes a specific command within the Itonami sense application runtime.
- `BlueprintRegistryEntry` (PK: `entityId`) — A catalog entry in the Itonami blueprint registry describing a domain blueprint and its ISIC classification.
