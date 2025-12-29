import { Routes } from '@angular/router';
import { AppLayoutComponent } from './layout/app.layout.component';

export const appRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: () => import('./home/home.routes').then(m => m.homeRoutes),
    component:AppLayoutComponent
  },
  {
  path: 'auth',
    loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule)
  }
  
];
