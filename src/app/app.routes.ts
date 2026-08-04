import { Routes } from '@angular/router';
import { canMatchFeature } from '@portal/core';
import { AppShellComponent } from '@portal/ui-organisms';
import { FeatureStubPage } from '@portal/stubs';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('@portal/dashboard').then((m) => m.DashboardPage),
      },
      {
        path: 'patients',
        loadChildren: () => import('@portal/patients').then((m) => m.PATIENT_ROUTES),
      },
      {
        path: 'appointments',
        loadChildren: () => import('@portal/appointments').then((m) => m.APPOINTMENT_ROUTES),
      },
      {
        path: 'calendar',
        loadComponent: () => import('@portal/appointments').then((m) => m.CalendarPage),
      },
      {
        path: 'tasks',
        loadComponent: () => import('@portal/tasks').then((m) => m.TaskListPage),
      },
      {
        path: 'profile',
        loadComponent: () => import('@portal/profile').then((m) => m.ProfilePage),
      },
      {
        path: 'settings',
        canMatch: [canMatchFeature('settings')],
        loadComponent: () => import('@portal/settings').then((m) => m.SettingsPage),
      },
      {
        path: 'messages',
        component: FeatureStubPage,
        data: {
          eyebrow: 'stub.messages.eyebrow',
          title: 'stub.messages.title',
          description: 'stub.messages.description',
          todo: 'stub.messages.todo',
          action: 'stub.messages.action',
        },
      },
      {
        path: 'resources',
        component: FeatureStubPage,
        data: {
          eyebrow: 'stub.resources.eyebrow',
          title: 'stub.resources.title',
          description: 'stub.resources.description',
          todo: 'stub.resources.todo',
          action: 'stub.resources.action',
        },
      },
      {
        path: 'reports',
        component: FeatureStubPage,
        data: {
          eyebrow: 'stub.reports.eyebrow',
          title: 'stub.reports.title',
          description: 'stub.reports.description',
          todo: 'stub.reports.todo',
          action: 'stub.reports.action',
        },
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
