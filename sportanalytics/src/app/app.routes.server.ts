import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: 'races/:year', renderMode: RenderMode.Server },
  { path: 'races/:year/:round', renderMode: RenderMode.Server },
  { path: 'coureurs/:id', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Prerender }
];