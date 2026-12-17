import { Routes } from '@angular/router';

export const PROVINCE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./province-list/province-list').then((module) => module.ProvinceList),
  },
];
