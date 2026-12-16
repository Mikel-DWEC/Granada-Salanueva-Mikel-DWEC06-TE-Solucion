import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { routing, appRoutingProviders } from './app.routing';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Inicio } from './components/inicio/inicio';
import { Recetas } from './components/recetas/recetas';
import { Categorias } from './components/categorias/categorias';
import { NuevaReceta } from './components/nueva-receta/nueva-receta';
import { AcercaDe } from './components/acerca-de/acerca-de';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@NgModule({
  declarations: [App, Inicio, Recetas, Categorias, NuevaReceta, AcercaDe, Navbar, Footer],
  imports: [BrowserModule, AppRoutingModule, routing],
  providers: [provideBrowserGlobalErrorListeners(), appRoutingProviders],
  bootstrap: [App],
})
export class AppModule {}
