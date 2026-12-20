import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { routing, appRoutingProviders } from './app.routing';
import { HttpClientModule } from '@angular/common/http';
//import { AppRoutingModule } from './app-routing-module';
import { RecetasService } from './services/recetasService';

import { App } from './app';
import { Inicio } from './components/inicio/inicio';
import { Recetas } from './components/recetas/recetas';
import { Categorias } from './components/categorias/categorias';
import { NuevaReceta } from './components/nueva-receta/nueva-receta';
import { AcercaDe } from './components/acerca-de/acerca-de';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { DetalleReceta } from './components/detalle-receta/detalle-receta';

@NgModule({
  declarations: [
    App,
    Inicio,
    Recetas,
    Categorias,
    NuevaReceta,
    AcercaDe,
    Navbar,
    Footer,
    DetalleReceta,
  ],
  imports: [BrowserModule, routing, HttpClientModule], //,AppRoutingModule
  providers: [provideBrowserGlobalErrorListeners(), appRoutingProviders, RecetasService],
  bootstrap: [App],
})
export class AppModule {}
