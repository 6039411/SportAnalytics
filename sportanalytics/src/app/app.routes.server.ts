import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'races/:year', renderMode: RenderMode.Client },
  { path: 'races/:year/:round', renderMode: RenderMode.Client },
  { path: 'coureurs/:id', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender }
];