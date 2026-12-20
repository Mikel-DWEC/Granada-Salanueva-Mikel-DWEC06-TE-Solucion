import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from '@angular/router';
import { Route } from '@angular/router';

import { Inicio } from './components/inicio/inicio';
import { Recetas } from './components/recetas/recetas';
import { DetalleReceta } from "./components/detalle-receta/detalle-receta";
import { Categorias } from './components/categorias/categorias';
import { NuevaReceta } from './components/nueva-receta/nueva-receta';
import { AcercaDe } from './components/acerca-de/acerca-de';

const appRoutes : Routes = [
    {path: '', component: Inicio},
    {path: 'recetas', component: Recetas},
    {path: 'receta/:id', component: DetalleReceta},
    {path: 'categorias', component: Categorias},
    {path: 'nueva-receta', component: NuevaReceta},
    {path: 'acerca-de', component: AcercaDe},
    {path: '**', component: Inicio} // El doble asterisco es un 404. Redirige al inicio
];

export const appRoutingProviders: any[] = [];
export const routing: ModuleWithProviders<Route> = RouterModule.forRoot(appRoutes);