import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent) },
  {
    path: 'callback',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'ajout',
    loadComponent: () =>
      import('./recipe-form/recipe-form.component').then((m) => m.RecipeFormComponent),
  },
  {
    path: 'edit/:name',
    loadComponent: () =>
      import('./recipe-form/recipe-form.component').then((m) => m.RecipeFormComponent),
  },
  { path: 'login', loadComponent: () => import('./login/login').then((m) => m.Login) },
];
