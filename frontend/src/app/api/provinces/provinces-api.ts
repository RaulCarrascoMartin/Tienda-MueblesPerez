import { httpResource, HttpResourceRef } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { apiUrl } from '../api';
import { Province } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class ProvincesApi {
  getProvinces(): HttpResourceRef<Province[] | undefined> {
    return httpResource<Province[]>(() => apiUrl('provinces'));
  }
}
