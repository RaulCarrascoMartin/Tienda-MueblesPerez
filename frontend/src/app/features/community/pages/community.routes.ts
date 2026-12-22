import { Routes } from '@angular/router';

export const COMMUNITY_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./community-list/community-list').then((module) => module.CommunityList),
  },
];
