import { Routes } from '@angular/router';
import { TranslatePage } from './pages/translate-page/translate-page';

export const routes: Routes = [
  {
    path: 'translate',
    component: TranslatePage
  },
  {
    path: '**',
    redirectTo: 'translate'
  }
];
