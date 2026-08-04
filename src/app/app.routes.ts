import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () =>
            import('./core/layout/layout.component').then(
                (m) => m.LayoutComponent
            ),
        children: [
            {
                path: '',
                redirectTo: 'tasks',
                pathMatch: 'full',
            },
            {
                path: 'tasks',
                loadChildren: () =>
                    import('./pages/tasks/tasks.routes').then((m) => m.TASK_ROUTES),
            },
            {
                path: '**',
                loadComponent: () =>
                    import('./pages/not-found/not-found.component').then(
                        (m) => m.NotFoundComponent
                    ),
            },
        ],
    },
];
