import {BaseEntity} from '../domain/model/base-entity';

export interface BaseAssembler<Entity extends BaseEntity, TResource extends BaseResource, TResponse extends Base Resource, TResponse> {
  toEntityFromResource(resource: TResource): TEntity;
  toResourceFromEntity(entity: TEntity): TResource;
  toEntitiesFromResponse(responce: TResponse): TEntity[];
}
