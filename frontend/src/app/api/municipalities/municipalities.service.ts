import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Injectable, Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { apiUrl } from '../api';
import { Municipality, MunicipalityCreate, MunicipalityUpdate } from '../generated/model/models';

@Injectable({ providedIn: 'root' })
export class MunicipalitiesService {
  private readonly http = inject(HttpClient);

  getMunicipalities(provinceCode: Signal<string>): HttpResourceRef<Municipality[] | undefined> {
    return httpResource<Municipality[]>(() => ({
      url: apiUrl('municipalities'),
      params: { provinceCode: provinceCode() },
    }));
  }

  createMunicipality(municipality: MunicipalityCreate): Observable<Municipality> {
    return this.http.post<Municipality>(apiUrl('municipalities'), municipality);
  }

  updateMunicipality(code: string, municipality: MunicipalityUpdate): Observable<Municipality> {
    return this.http.put<Municipality>(apiUrl('municipalities', code), municipality);
  }

  deleteMunicipality(code: string): Observable<void> {
    return this.http.delete<void>(apiUrl('municipalities', code));
  }
}
