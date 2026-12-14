import { Injectable } from '@angular/core';
import { AutonomousCommunity, Municipality, Province } from './territory.model';

// Datos de ejemplo mientras no hay backend (ver AGENTS.md del issue). Se sustituye
// por un territory-api.ts contra /api/autonomous-communities, /provinces y
// /municipalities en cuanto exista la carga del INE.
@Injectable({ providedIn: 'root' })
export class TerritoryProvisionalData {
  private readonly communities: AutonomousCommunity[] = [{ code: '10', name: 'Comunitat Valenciana' }];

  private readonly provinces: Province[] = [
    { code: '03', name: 'Alicante/Alacant', communityCode: '10' },
    { code: '12', name: 'Castellón/Castelló', communityCode: '10' },
    { code: '46', name: 'Valencia/València', communityCode: '10' },
  ];

  private readonly municipalities: Municipality[] = [
    { code: '03014', name: 'Alicante/Alacant', provinceCode: '03' },
    { code: '03031', name: 'Benidorm', provinceCode: '03' },
    { code: '03065', name: 'Elche/Elx', provinceCode: '03' },
    { code: '12040', name: 'Castellón de la Plana/Castelló de la Plana', provinceCode: '12' },
    { code: '12138', name: 'Vinaròs', provinceCode: '12' },
    { code: '46017', name: 'Alzira', provinceCode: '46' },
    { code: '46184', name: 'Paterna', provinceCode: '46' },
    { code: '46250', name: 'Valencia/València', provinceCode: '46' },
  ];

  getAutonomousCommunities(): AutonomousCommunity[] {
    return this.communities;
  }

  getProvinces(communityCode?: string): Province[] {
    return communityCode
      ? this.provinces.filter((province) => province.communityCode === communityCode)
      : this.provinces;
  }

  getMunicipalities(provinceCode?: string): Municipality[] {
    return provinceCode
      ? this.municipalities.filter((municipality) => municipality.provinceCode === provinceCode)
      : this.municipalities;
  }
}
