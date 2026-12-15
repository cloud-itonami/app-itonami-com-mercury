import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateBoundaryViolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryName: {
      displayName: 'BoundaryName';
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
    enforcementLevel: {
      displayName: 'EnforcementLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    forbiddenPatterns: {
      displayName: 'ForbiddenPatterns';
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
   * Increments the enforcement level and logs a violation event for the specified security boundary.
   */
  export interface Params {
    readonly boundaryName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementLevel: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forbiddenPatterns: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Increments the enforcement level and logs a violation event for the specified security boundary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateBoundaryViolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateBoundaryViolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Increments the enforcement level and logs a violation event for the specified security boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} enforcementLevel
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} forbiddenPatterns
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateBoundaryViolation extends ActionDefinition<escalateBoundaryViolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateBoundaryViolation';
    description: 'Increments the enforcement level and logs a violation event for the specified security boundary.';
    displayName: 'Escalate Boundary Violation';
    modifiedEntities: {
      SecurityBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateBoundaryViolation.ParamsDefinition;
    rid: 'ri.action.escalate-boundary-violation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-boundary-violation';

    signatures: escalateBoundaryViolation.Signatures;
  };
  apiName: 'escalateBoundaryViolation';
  type: 'action';
  unsanitizedApiName: 'escalate-boundary-violation';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateBoundaryViolation: escalateBoundaryViolation = {
  apiName: 'escalateBoundaryViolation',
  type: 'action',
  unsanitizedApiName: 'escalate-boundary-violation',
  osdkMetadata: $osdkMetadata,
};
