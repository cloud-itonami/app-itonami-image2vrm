import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AvatarDeclaration } from './AvatarDeclaration.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ShaderPipeline {
  export type PropertyKeys =
    | 'assetLibrarySize'
    | 'boneCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isImplemented'
    | 'morphTargetCount'
    | 'pipelineName'
    | 'springBoneChainCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly declaringPipeline: $SingleLinkAccessor<AvatarDeclaration>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssetLibrarySize'
     */
    readonly assetLibrarySize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BoneCount'
     */
    readonly boneCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsImplemented'
     */
    readonly isImplemented: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MorphTargetCount'
     */
    readonly morphTargetCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipelineName'
     */
    readonly pipelineName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SpringBoneChainCount'
     */
    readonly springBoneChainCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ShaderPipeline, ShaderPipeline.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShaderPipeline.Props = keyof ShaderPipeline.Props,
  > = $Osdk.Instance<ShaderPipeline, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShaderPipeline.Props = keyof ShaderPipeline.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShaderPipeline extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShaderPipeline';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShaderPipeline.ObjectSet;
    props: ShaderPipeline.Props;
    linksType: ShaderPipeline.Links;
    strictProps: ShaderPipeline.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ShaderPipeline';
    description: 'A declared or implemented rendering pipeline specification including shader types, morph targets, bones, and spring-bone chains.';
    displayName: 'Shader Pipeline';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      declaringPipeline: $ObjectMetadata.Link<AvatarDeclaration, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssetLibrarySize'
       */
      assetLibrarySize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BoneCount'
       */
      boneCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsImplemented'
       */
      isImplemented: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MorphTargetCount'
       */
      morphTargetCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipelineName'
       */
      pipelineName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SpringBoneChainCount'
       */
      springBoneChainCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ShaderPipeline';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShaderPipeline = {
  type: 'object',
  apiName: 'ShaderPipeline',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShaderPipeline',
  },
} satisfies ShaderPipeline & { internalDoNotUseMetadata: { rid: string } } as ShaderPipeline;
