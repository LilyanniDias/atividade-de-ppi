import { Routes } from '@angular/router';
import { Busca } from './busca/busca';
import { Inicio } from './inicio/inicio';

export const routes: Routes = [
    {path: 'inicio', component: Inicio},
    {path: 'busca', component: Busca},
    {path: '', redirectTo: '/inicio', pathMatch: 'full'}
];
