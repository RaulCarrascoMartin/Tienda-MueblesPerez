import { Routes } from '@angular/router';

export const TERRITORY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./territory-list/territory-list').then((module) => module.TerritoryList),
  },
];
