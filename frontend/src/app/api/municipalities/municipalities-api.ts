import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable, Signal } from '@angular/core';
import { apiUrl } from '../api';
import { Municipality } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class MunicipalitiesApi {
  getMunicipalities(provinceCode: Signal<string>): HttpResourceRef<Municipality[] | undefined> {
    return httpResource<Municipality[]>(() => ({
      url: apiUrl('municipalities'),
      params: { provinceCode: provinceCode() },
    }));
  }
}
