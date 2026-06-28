import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'characters', pathMatch: 'full' },
  {
    path: 'characters',
    loadComponent: () =>
      import('./components/character-list/character-list')
        .then(m => m.CharacterListComponent)
  },
  {
    path: 'characters/:id',
    loadComponent: () =>
      import('./components/character-detail/character-detail')
        .then(m => m.CharacterDetail)
  }
];