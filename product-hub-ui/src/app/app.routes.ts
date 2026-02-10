import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/backlog/product-list.component').then(m => m.ProductListComponent)
  },
  {
    path: 'backlog',
    loadComponent: () =>
      import('./components/backlog/backlog.component').then(m => m.BacklogComponent)
  },
  {
    path: 'phases',
    loadComponent: () =>
      import('./components/phases/phase-tracker.component').then(m => m.PhaseTrackerComponent)
  },
  {
    path: 'artifacts',
    loadComponent: () =>
      import('./components/artifacts/artifact-list.component').then(m => m.ArtifactListComponent)
  },
  {
    path: 'agents',
    loadComponent: () =>
      import('./components/agents/agent-dashboard.component').then(m => m.AgentDashboardComponent)
  }
];
