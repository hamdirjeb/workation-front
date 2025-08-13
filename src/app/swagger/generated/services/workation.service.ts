/* tslint:disable */
import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpRequest, HttpResponse} from '@angular/common/http';
import {BaseService as __BaseService} from '../base-service';
import {ApiConfiguration as __Configuration} from '../api-configuration';
import {StrictHttpResponse as __StrictHttpResponse} from '../strict-http-response';
import {Observable as __Observable} from 'rxjs';
import {filter as __filter, map as __map} from 'rxjs/operators';

import {WorkationDto} from '../models/workation-dto';

@Injectable({
    providedIn: 'root',
})
class WorkationService extends __BaseService {

    constructor(
        config: __Configuration,
        http: HttpClient
    ) {
        super(config, http);
    }

    getAllResponse(): __Observable<__StrictHttpResponse<Array<WorkationDto>>> {
        let __params = this.newParams();
        let __headers = new HttpHeaders();
        let __body: any = null;

        let req = new HttpRequest<any>(
            'GET',
            this.rootUrl + `/workflex/workation/`,
            __body,
            {
                headers: __headers,
                params: __params,
                responseType: 'json'
            });

        return this.http.request<any>(req).pipe(
            __filter(_r => _r instanceof HttpResponse),
            __map((_r) => {
                return _r as __StrictHttpResponse<Array<WorkationDto>>;
            })
        );
    }

    getAll(): __Observable<Array<WorkationDto>> {
        return this.getAllResponse().pipe(
            __map(_r => _r.body as Array<WorkationDto>)
        );
    }

}

module WorkationService {
}

export {WorkationService}
