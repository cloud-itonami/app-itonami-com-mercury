import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewMercuryContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryScope: {
      displayName: 'BoundaryScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractVersion: {
      displayName: 'ContractVersion';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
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
   * Updates the lastReviewedAt timestamp and re-validates the contract against current security boundaries.
   */
  export interface Params {
    readonly boundaryScope: ActionParam.PrimitiveType<'string'>;

    readonly contractVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the lastReviewedAt timestamp and re-validates the contract against current security boundaries.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewMercuryContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewMercuryContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the lastReviewedAt timestamp and re-validates the contract against current security boundaries.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryScope
 * @param {ActionParam.PrimitiveType<"string">} contractVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewMercuryContract extends ActionDefinition<reviewMercuryContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewMercuryContract';
    description: 'Updates the lastReviewedAt timestamp and re-validates the contract against current security boundaries.';
    displayName: 'Review Mercury Contract';
    modifiedEntities: {
      MercuryContract: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewMercuryContract.ParamsDefinition;
    rid: 'ri.action.review-mercury-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-mercury-contract';

    signatures: reviewMercuryContract.Signatures;
  };
  apiName: 'reviewMercuryContract';
  type: 'action';
  unsanitizedApiName: 'review-mercury-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewMercuryContract: reviewMercuryContract = {
  apiName: 'reviewMercuryContract',
  type: 'action',
  unsanitizedApiName: 'review-mercury-contract',
  osdkMetadata: $osdkMetadata,
};
