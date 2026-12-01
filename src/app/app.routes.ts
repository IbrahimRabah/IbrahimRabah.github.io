import { Routes } from '@angular/router';
import { Home } from './pages/home';

export const routes: Routes = [
  { path: '', component: Home, data: { lang: 'en' } },
  { path: 'ar', component: Home, data: { lang: 'ar' } },
  { path: '**', redirectTo: '' },
];
