import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { Account } from './features/auth/account/account';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { OpponentList } from './features/opponents/opponent-list/opponent-list';
import { OpponentForm } from './features/opponents/opponent-form/opponent-form';
import { StatisticsPage } from './features/statistics/statistics-page/statistics-page';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'account', component: Account, canActivate: [authGuard] },
  { path: 'opponents', component: OpponentList },
  { path: 'opponents/new', component: OpponentForm },
  { path: 'statistics', component: StatisticsPage },
  { path: 'opponents/:id/edit', component: OpponentForm },
];
