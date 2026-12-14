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
      { path: '', pathMatch: 'full', redirectTo: 'territorio' },
      {
        path: 'territorio',
        loadChildren: () =>
          import('./features/territory/pages/territory.routes').then(
            (module) => module.TERRITORY_ROUTES,
          ),
      },
    ],
  },
  { path: '**', redirectTo: 'territorio' },
];
