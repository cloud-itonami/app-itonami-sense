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
    handlerSourceLine: {
      displayName: 'HandlerSourceLine';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    hasReadPath: {
      displayName: 'HasReadPath';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastVerifiedTimestamp: {
      displayName: 'LastVerifiedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Runs docs/verify-docs-claims.cljk to re-verify that a command handler's documented behavior matches its implementation.
   */
  export interface Params {
    readonly commandName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handlerSourceLine: ActionParam.PrimitiveType<'integer'>;

    readonly hasReadPath: ActionParam.PrimitiveType<'boolean'>;

    readonly lastVerifiedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs docs/verify-docs-claims.cljk to re-verify that a command handler's documented behavior matches its implementation.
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
 * Runs docs/verify-docs-claims.cljk to re-verify that a command handler's documented behavior matches its implementation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commandName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} handlerSourceLine
 * @param {ActionParam.PrimitiveType<"boolean">} hasReadPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyHandlerClaim extends ActionDefinition<verifyHandlerClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyHandlerClaim';
    description: "Runs docs/verify-docs-claims.cljk to re-verify that a command handler's documented behavior matches its implementation.";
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
