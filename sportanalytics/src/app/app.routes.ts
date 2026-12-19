import { Routes } from '@angular/router';
import { Races } from './races/races';
import { Coureurs } from './coureurs/coureurs';
import { Coureurdetails } from './coureurdetails/coureurdetails';

export const routes: Routes = [
  { path: '', redirectTo: 'races', pathMatch: 'full' },

  { path: 'races', redirectTo: 'races/2025', pathMatch: 'full' },
  { path: 'races/:year', component: Races, title: 'Races per seizoen' },
  { path: 'races/:year/:round', component: Races, title: 'Race-uitslag' },

  { path: 'coureurs', component: Coureurs, title: 'Coureurs' },
  { path: 'coureurs/:id', component: Coureurdetails, title: 'Coureurdetails' },
];