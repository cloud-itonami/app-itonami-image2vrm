import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAvatarDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declarationName: {
      displayName: 'DeclarationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    declaredCapabilities: {
      displayName: 'DeclaredCapabilities';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    domainSlug: {
      displayName: 'DomainSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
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
   * Create a new avatar declaration record from blueprint.edn or README.edn metadata.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationName: ActionParam.PrimitiveType<'string'>;

    readonly declaredCapabilities?: ActionParam.PrimitiveType<'string'> | null;

    readonly domainSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new avatar declaration record from blueprint.edn or README.edn metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAvatarDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAvatarDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new avatar declaration record from blueprint.edn or README.edn metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationName
 * @param {ActionParam.PrimitiveType<"string">} [declaredCapabilities]
 * @param {ActionParam.PrimitiveType<"string">} domainSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAvatarDeclaration extends ActionDefinition<registerAvatarDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAvatarDeclaration';
    description: 'Create a new avatar declaration record from blueprint.edn or README.edn metadata.';
    displayName: 'Register Avatar Declaration';
    modifiedEntities: {
      AvatarDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAvatarDeclaration.ParamsDefinition;
    rid: 'ri.action.register-avatar-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-avatar-declaration';

    signatures: registerAvatarDeclaration.Signatures;
  };
  apiName: 'registerAvatarDeclaration';
  type: 'action';
  unsanitizedApiName: 'register-avatar-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAvatarDeclaration: registerAvatarDeclaration = {
  apiName: 'registerAvatarDeclaration',
  type: 'action',
  unsanitizedApiName: 'register-avatar-declaration',
  osdkMetadata: $osdkMetadata,
};
