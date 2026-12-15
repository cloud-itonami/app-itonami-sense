import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveReconstruction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meshFaceCount: {
      displayName: 'MeshFaceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reconstructionName: {
      displayName: 'ReconstructionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    structuralAccuracy: {
      displayName: 'StructuralAccuracy';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a building reconstruction as approved after structural accuracy review passes threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meshFaceCount: ActionParam.PrimitiveType<'integer'>;

    readonly reconstructionName: ActionParam.PrimitiveType<'string'>;

    readonly structuralAccuracy: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a building reconstruction as approved after structural accuracy review passes threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveReconstruction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveReconstruction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a building reconstruction as approved after structural accuracy review passes threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"integer">} meshFaceCount
 * @param {ActionParam.PrimitiveType<"string">} reconstructionName
 * @param {ActionParam.PrimitiveType<"double">} structuralAccuracy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveReconstruction extends ActionDefinition<approveReconstruction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveReconstruction';
    description: 'Marks a building reconstruction as approved after structural accuracy review passes threshold.';
    displayName: 'Approve Reconstruction';
    modifiedEntities: {
      BuildingReconstruction: {
        created: true;
        modified: false;
      };
    };
    parameters: approveReconstruction.ParamsDefinition;
    rid: 'ri.action.approve-reconstruction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-reconstruction';

    signatures: approveReconstruction.Signatures;
  };
  apiName: 'approveReconstruction';
  type: 'action';
  unsanitizedApiName: 'approve-reconstruction';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveReconstruction: approveReconstruction = {
  apiName: 'approveReconstruction',
  type: 'action',
  unsanitizedApiName: 'approve-reconstruction',
  osdkMetadata: $osdkMetadata,
};
