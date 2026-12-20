import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { RecetasService } from '../../services/recetasService';
import { Receta } from '../../models/Receta';

@Component({
  selector: 'app-detalle-receta',
  standalone: false,
  styleUrl: './detalle-receta.css',
  templateUrl: './detalle-receta.html',
})
export class DetalleReceta implements OnInit {

  public receta: Receta | null = null;

  constructor(
      private _route: ActivatedRoute,
      private _router: Router,
      private _recetaService : RecetasService,
      private _cdr: ChangeDetectorRef
      )
  {
    this._route = _route;
    this._router = _router;
  }

  ngOnInit(): void {
    this._route.params.subscribe((params:Params) => {
      console.log("Id receta",params);
      let idReceta: number = params['id'];
      this._recetaService.getRecetaById(idReceta).subscribe(
        result => {this.receta = result;this._cdr.detectChanges();console.log(this.receta)},
        error => {console.log(error)}
      );
    })
  }
}
