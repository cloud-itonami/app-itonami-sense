import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyHandlerClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    claimVerified: {
      displayName: 'ClaimVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    commandName: {
      displayName: 'CommandName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    handlerVersion: {
      displayName: 'HandlerVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastInvokedAt: {
      displayName: 'LastInvokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    readPathActive: {
      displayName: 'ReadPathActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Verifies the integrity claim of a command handler, updating the claimVerified property and recording verification timestamp.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly claimVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly commandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastInvokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly readPathActive: ActionParam.PrimitiveType<'boolean'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies the integrity claim of a command handler, updating the claimVerified property and recording verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyHandlerClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyHandlerClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies the integrity claim of a command handler, updating the claimVerified property and recording verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"boolean">} [claimVerified]
 * @param {ActionParam.PrimitiveType<"string">} commandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handlerVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInvokedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} readPathActive
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyHandlerClaim extends ActionDefinition<verifyHandlerClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyHandlerClaim';
    description: 'Verifies the integrity claim of a command handler, updating the claimVerified property and recording verification timestamp.';
    displayName: 'Verify Handler Claim';
    modifiedEntities: {
      CommandHandler: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyHandlerClaim.ParamsDefinition;
    rid: 'ri.action.verify-handler-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-handler-claim';

    signatures: verifyHandlerClaim.Signatures;
  };
  apiName: 'verifyHandlerClaim';
  type: 'action';
  unsanitizedApiName: 'verify-handler-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyHandlerClaim: verifyHandlerClaim = {
  apiName: 'verifyHandlerClaim',
  type: 'action',
  unsanitizedApiName: 'verify-handler-claim',
  osdkMetadata: $osdkMetadata,
};
