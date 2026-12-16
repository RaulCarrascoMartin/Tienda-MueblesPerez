import { Component, computed, inject, signal } from '@angular/core';
import { PageHeader } from '../../../../shared/ui/components/page-header/page-header';
import { Column } from '../../../../shared/ui/components/table/column';
import { Table } from '../../../../shared/ui/components/table/table';
import { AutonomousCommunity, Province } from '../../provisional/territory.model';
import { TerritoryProvisionalData } from '../../provisional/territory-provisional-data';

@Component({
  selector: 'mp-territory-list',
  imports: [PageHeader, Table, Column],
  templateUrl: './territory-list.html',
})
export class TerritoryList {
  private readonly data = inject(TerritoryProvisionalData);

  protected readonly communities = this.data.getAutonomousCommunities();
  protected readonly selectedCommunity = signal<AutonomousCommunity | null>(null);

  protected readonly provinces = computed(() =>
    this.data.getProvinces(this.selectedCommunity()?.code),
  );
  protected readonly selectedProvince = signal<Province | null>(null);

  protected readonly municipalities = computed(() =>
    this.data.getMunicipalities(this.selectedProvince()?.code),
  );

  protected selectCommunity(community: AutonomousCommunity): void {
    this.selectedCommunity.set(community);
    this.selectedProvince.set(null);
  }

  protected selectProvince(province: Province): void {
    this.selectedProvince.set(province);
  }
}
