import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api';
import { Province, ProvinceUpdate } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class ProvincesService {
  private readonly http = inject(HttpClient);

  getProvinces(): HttpResourceRef<Province[] | undefined> {
    return httpResource<Province[]>(() => apiUrl('provinces'));
  }

  getProvince(code: Signal<string>): HttpResourceRef<Province | undefined> {
    return httpResource<Province>(() => apiUrl('provinces', code()));
  }

  createProvince(province: Province): Observable<Province> {
    return this.http.post<Province>(apiUrl('provinces'), province);
  }

  updateProvince(code: string, province: ProvinceUpdate): Observable<Province> {
    return this.http.put<Province>(apiUrl('provinces', code), province);
  }

  deleteProvince(code: string): Observable<void> {
    return this.http.delete<void>(apiUrl('provinces', code));
  }
}
