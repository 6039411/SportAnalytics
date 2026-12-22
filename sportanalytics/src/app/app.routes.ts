import { Routes } from '@angular/router';
import { Races } from './races/races';
import { Coureurs } from './coureurs/coureurs';
import { Coureurdetails } from './coureurdetails/coureurdetails';
import { Teams } from './teams/teams';
import { Circuits } from './circuits/circuits';

export const routes: Routes = [
  { path: '', redirectTo: 'races', pathMatch: 'full' },

  { path: 'races', redirectTo: 'races/2025', pathMatch: 'full' },
  { path: 'races/:year', component: Races, title: 'Races per seizoen' },
  { path: 'races/:year/:round', component: Races, title: 'Race-uitslag' },

  { path: 'coureurs', component: Coureurs, title: 'Coureurs' },
  { path: 'coureurs/:id', component: Coureurdetails, title: 'Coureurdetails' },

  { path: 'teams', component: Teams, title: 'Teams' },

  { path: 'circuits', component: Circuits, title: 'Circuits' },
];