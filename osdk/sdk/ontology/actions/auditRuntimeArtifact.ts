import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditRuntimeArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactKind: {
      displayName: 'ArtifactKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    filePath: {
      displayName: 'FilePath';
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
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Inspect a runtime artifact and flag discrepancies between declared and actual behavior.
   */
  export interface Params {
    readonly artifactKind: ActionParam.PrimitiveType<'string'>;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Inspect a runtime artifact and flag discrepancies between declared and actual behavior.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditRuntimeArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditRuntimeArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Inspect a runtime artifact and flag discrepancies between declared and actual behavior.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactKind
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} [lineCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditRuntimeArtifact extends ActionDefinition<auditRuntimeArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditRuntimeArtifact';
    description: 'Inspect a runtime artifact and flag discrepancies between declared and actual behavior.';
    displayName: 'Audit Runtime Artifact';
    modifiedEntities: {
      RuntimeArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: auditRuntimeArtifact.ParamsDefinition;
    rid: 'ri.action.audit-runtime-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-runtime-artifact';

    signatures: auditRuntimeArtifact.Signatures;
  };
  apiName: 'auditRuntimeArtifact';
  type: 'action';
  unsanitizedApiName: 'audit-runtime-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditRuntimeArtifact: auditRuntimeArtifact = {
  apiName: 'auditRuntimeArtifact',
  type: 'action',
  unsanitizedApiName: 'audit-runtime-artifact',
  osdkMetadata: $osdkMetadata,
};
