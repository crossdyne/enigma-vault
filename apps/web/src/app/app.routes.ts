import { Routes } from '@angular/router';

export const appRoutes: Routes = [
    { path: '', redirectTo: '/overview/dashboard', pathMatch: 'full' },
    {
        path: '',
        loadComponent: () => import('../layouts/main/main-layout.component').then(c => c.MainLayoutComponent),
        children: [
            { path: 'overview/dashboard', loadComponent: () => import('../features/overview/pages/dashboard/dashboard-page.component').then(c => c.DashboardPageComponent) }
        ]
    },
    {
        path: '**',
        loadComponent: () => import('../shared/pages/not-found/not-found.component').then(c => c.NotFoundComponent)
    }
];