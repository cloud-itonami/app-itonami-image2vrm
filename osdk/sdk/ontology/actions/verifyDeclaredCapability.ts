import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDeclaredCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityDescription: {
      displayName: 'CapabilityDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capabilityName: {
      displayName: 'CapabilityName';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    verificationNote: {
      displayName: 'VerificationNote';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Mark a declared capability as verified or unverified based on runtime artifact inspection.
   */
  export interface Params {
    readonly capabilityDescription: ActionParam.PrimitiveType<'string'>;

    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationNote?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a declared capability as verified or unverified based on runtime artifact inspection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDeclaredCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDeclaredCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a declared capability as verified or unverified based on runtime artifact inspection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityDescription
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationNote]
 */
export interface verifyDeclaredCapability extends ActionDefinition<verifyDeclaredCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDeclaredCapability';
    description: 'Mark a declared capability as verified or unverified based on runtime artifact inspection.';
    displayName: 'Verify Declared Capability';
    modifiedEntities: {
      DeclaredCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDeclaredCapability.ParamsDefinition;
    rid: 'ri.action.verify-declared-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-declared-capability';

    signatures: verifyDeclaredCapability.Signatures;
  };
  apiName: 'verifyDeclaredCapability';
  type: 'action';
  unsanitizedApiName: 'verify-declared-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDeclaredCapability: verifyDeclaredCapability = {
  apiName: 'verifyDeclaredCapability',
  type: 'action',
  unsanitizedApiName: 'verify-declared-capability',
  osdkMetadata: $osdkMetadata,
};
