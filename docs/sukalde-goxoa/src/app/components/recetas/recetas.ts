import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RecetasService } from '../../services/recetasService';
import { Receta } from '../../models/Receta';

@Component({
  selector: 'app-recetas',
  standalone: false,
  styleUrl: './recetas.css',
  templateUrl: './recetas.html'
  //providers:[RecetasService]
})
export class Recetas implements OnInit{

  public listaRecetas: Array<Receta> = [];
  constructor(private _recetasService: RecetasService, private _cdr: ChangeDetectorRef){

  }
    
  ngOnInit(): void {
    this._recetasService.getRecetas().subscribe(
      result => {
            this.listaRecetas = result.recipes;
            this._cdr.detectChanges();
            console.log(this.listaRecetas)},
      error => {console.log(<any>error)}
    )
  }
}
