import type { Routes } from '@angular/router';

export const INVITES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/invitations/invitations.page').then((m) => m.InvitationsPage),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./pages/invitation-create/invitation-create.page').then((m) => m.InvitationCreatePage),
  },
  // this one must stay BEFORE ':id', or the router reads "created" as an id
  {
    path: 'created',
    loadComponent: () =>
      import('./pages/invitation-created/invitation-created.page').then((m) => m.InvitationCreatedPage),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./pages/invitation-detail/invitation-detail.page').then((m) => m.InvitationDetailPage),
  },
];
