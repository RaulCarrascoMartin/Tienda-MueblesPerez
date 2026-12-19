import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./shared/common/login/login').then((module) => module.Login),
  },
  {
    path: '',
    loadComponent: () =>
      import('./shared/common/main-layout/main-layout').then((module) => module.MainLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'provincias' },
      // Antes de «provincias», que si no se lo quedaría su «:code».
      {
        path: 'provincias/comunidades',
        loadChildren: () =>
          import('./features/community/pages/community.routes').then(
            (module) => module.COMMUNITY_ROUTES,
          ),
      },
      {
        path: 'provincias',
        loadChildren: () =>
          import('./features/province/pages/province.routes').then(
            (module) => module.PROVINCE_ROUTES,
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'provincias' },
];
