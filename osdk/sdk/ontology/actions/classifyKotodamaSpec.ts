import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyKotodamaSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autonomyLevel: {
      displayName: 'AutonomyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    characterName: {
      displayName: 'CharacterName';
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
    dataSources: {
      displayName: 'DataSources';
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
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specPath: {
      displayName: 'SpecPath';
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
   * Assign an autonomy level and data-source classification to a kotodama specification.
   */
  export interface Params {
    readonly autonomyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly characterName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataSources: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly specPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign an autonomy level and data-source classification to a kotodama specification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyKotodamaSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyKotodamaSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign an autonomy level and data-source classification to a kotodama specification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [autonomyLevel]
 * @param {ActionParam.PrimitiveType<"string">} characterName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dataSources
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"string">} [specPath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyKotodamaSpec extends ActionDefinition<classifyKotodamaSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyKotodamaSpec';
    description: 'Assign an autonomy level and data-source classification to a kotodama specification.';
    displayName: 'Classify Kotodama Spec';
    modifiedEntities: {
      KotodamaSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyKotodamaSpec.ParamsDefinition;
    rid: 'ri.action.classify-kotodama-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-kotodama-spec';

    signatures: classifyKotodamaSpec.Signatures;
  };
  apiName: 'classifyKotodamaSpec';
  type: 'action';
  unsanitizedApiName: 'classify-kotodama-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyKotodamaSpec: classifyKotodamaSpec = {
  apiName: 'classifyKotodamaSpec',
  type: 'action',
  unsanitizedApiName: 'classify-kotodama-spec',
  osdkMetadata: $osdkMetadata,
};
