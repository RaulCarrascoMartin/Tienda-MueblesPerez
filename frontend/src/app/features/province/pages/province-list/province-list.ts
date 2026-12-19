import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { AutonomousCommunitiesApi } from '../../../../api/autonomous-communities/autonomous-communities-api';
import { Province } from '../../../../api/generated/model/models';
import { ProvincesApi } from '../../../../api/provinces/provinces-api';
import { Button } from '../../../../shared/ui/components/button/button';
import { PageHeader } from '../../../../shared/ui/components/page-header/page-header';
import { Panel } from '../../../../shared/ui/components/panel/panel';
import { PanelFooter, PanelTop } from '../../../../shared/ui/components/panel/panel-areas';
import { Resource } from '../../../../shared/ui/components/resource/resource';
import { normalizeText } from '../../../../shared/ui/components/search-field/normalize-text';
import { SearchField } from '../../../../shared/ui/components/search-field/search-field';
import { StateMessage } from '../../../../shared/ui/components/state-message/state-message';
import { Column } from '../../../../shared/ui/components/table/column';
import { Table, TableGroup } from '../../../../shared/ui/components/table/table';

@Component({
  imports: [
    MatIconModule,
    Button,
    PageHeader,
    Panel,
    PanelTop,
    PanelFooter,
    Resource,
    SearchField,
    StateMessage,
    Table,
    Column,
  ],
  templateUrl: './province-list.html',
})
export class ProvinceList {
  protected readonly provinces = inject(ProvincesApi).getProvinces();
  protected readonly communities = inject(AutonomousCommunitiesApi).getAutonomousCommunities();

  private readonly router = inject(Router);

  protected readonly search = signal('');
  private readonly searchField = viewChild.required(SearchField);

  // Todas las provincias, agrupadas y ordenadas. Vacío mientras falte alguna respuesta.
  private readonly communityGroups = computed(() => {
    if (!this.provinces.hasValue() || !this.communities.hasValue()) {
      return [];
    }
    const provinces = this.provinces.value();
    return this.communities
      .value()
      .map(({ code, name }) => ({
        name,
        provinces: provinces
          .filter((province) => province.communityCode === code)
          .sort((a, b) => a.code.localeCompare(b.code, 'es')),
      }))
      .filter((group) => group.provinces.length > 0)
      .sort((a, b) => a.name.localeCompare(b.name, 'es'));
  });

  protected readonly groups = computed<TableGroup<Province>[]>(() => {
    const text = normalizeText(this.search().trim());
    return this.communityGroups()
      .map(({ name, provinces }) => ({
        name,
        rows: provinces.filter((province) =>
          [province.code, province.name, name].some((value) => normalizeText(value).includes(text)),
        ),
      }))
      .filter((group) => group.rows.length > 0)
      .map((group) => ({ ...group, count: provinceCount(group.rows.length) }));
  });

  protected readonly hasProvinces = computed(() => this.communityGroups().length > 0);

  protected readonly count = computed(() => {
    const groups = this.groups();
    const provinces = groups.reduce((total, group) => total + group.rows.length, 0);
    const communities =
      groups.length === 1 ? '1 comunidad autónoma' : `${groups.length} comunidades autónomas`;
    return `${provinceCount(provinces)} en ${communities}`;
  });

  protected create(): void {
    this.router.navigate(['/provincias', 'nueva']);
  }

  protected openCommunities(): void {
    this.router.navigate(['/provincias', 'comunidades']);
  }

  protected open(province: Province): void {
    this.router.navigate(['/provincias', province.code]);
  }

  protected clearSearch(): void {
    this.search.set('');
    this.searchField().focus();
  }
}

function provinceCount(count: number): string {
  return count === 1 ? '1 provincia' : `${count} provincias`;
}
