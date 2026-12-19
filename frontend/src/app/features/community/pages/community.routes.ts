import { Routes } from '@angular/router';

// Los diálogos de comunidad no tienen ruta: abren sobre su listado.
export const COMMUNITY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./community-list/community-list').then((module) => module.CommunityList),
  },
];
