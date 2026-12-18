import { CanDeactivateFn, Routes } from '@angular/router';

export interface CanLeave {
  canLeave(): boolean | Promise<boolean>;
}

export const unsavedChangesGuard: CanDeactivateFn<CanLeave> = (page) => page.canLeave();

export const PROVINCE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./province-list/province-list').then((module) => module.ProvinceList),
  },
  // Antes de ':code', que si no se quedaría con «nueva».
  {
    path: 'nueva',
    loadComponent: () =>
      import('./province-create/province-create').then((module) => module.ProvinceCreate),
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':code',
    loadComponent: () =>
      import('./province-detail/province-detail').then((module) => module.ProvinceDetail),
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':code/borrar',
    loadComponent: () =>
      import('./province-detail/province-detail').then((module) => module.ProvinceDetail),
    data: { confirmDelete: true },
  },
];
