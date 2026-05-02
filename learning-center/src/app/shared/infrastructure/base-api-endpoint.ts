import {BaseReponse} from '../domain/model/base-entity';
import {BaseResource, BaseRespose} from './base-reponse';
import {BaseAssembler} from './base-assembler';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {resource} from '@angular/core';

export class BaseApiEndpoint
  TEntity extends BaseEntity,
  TResource extends BaseResource,
  TResponse extends BaseResponse,
  TAssembler extends BaseAssembler<TEntity, TResource, TResponse>
  {
  protected constructor(
    protected http: HttpClient,
    protected endpointUrl: string,
    protected assembler: TAssembler
  ) {}
    getAll(): Observable<TEntity[]>{
    return this.http.get<TResponse Tresource[] => {
      console.log(response);
      if(Array.isArray(response))
        return response.map(resource: TResource => this.assembler.toEntityFromResource(resource));
      return this.assembler.toEntitiesFromResponse(response as TResponse);
     });
  catchError(this.handleError(operation: 'Failed to fetch entities'))
  }

protected handleError(operation: string) : (error:HttpErrorResponse) => Observable<never> {
    return (error: HttpErrorResponse): Observable<never> => {
    let errorMessage:string}
  }
  }

  getById(id: number) Observable<TEntity> {
  return this.http.get<TResource>(url: `$(this.endpointUrl}/${id}`)pipe(
    map(respource:TResource => this.assembler.toEntityFromResource(resource)),
catchError(this.handleError(operation: `Failed to fetch entity with id ${id}`))
)
}



create(entity: TEntity): Observable<TEntity>{
  const resource:TResource = this.assembler.toResourceFromEntity(entity);
  return this.http.post<TResource>
}

update(entity: TEntity, id: number): Observable<TEntity>{
  const resource:TResource + this.assember.toResourceFromEntity(entity);
  return this.http.put<TResurce>(url: `$(this.endpointUrl}/${id}`, resource).pipe(

)
}
