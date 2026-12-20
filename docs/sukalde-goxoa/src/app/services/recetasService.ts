import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

/*
URL base del recurso:
https://dummyjson.com/recipes

Endpoints CRUD completos:
- GET All (Todas):       https://dummyjson.com/recipes
- GET ById (Una por ID): https://dummyjson.com/recipes/1
- POST (Crear nueva):    https://dummyjson.com/recipes/add
- PUT (Actualizar):      https://dummyjson.com/recipes/1
- DELETE (Eliminar):     https://dummyjson.com/recipes/1

*/


@Injectable()
export class RecetasService {

    public url: string;

    constructor(public _http: HttpClient) {
        this.url = "https://dummyjson.com/recipes";
    }

    getRecetas():Observable<any>{
        return this._http.get(this.url);
    }

    getRecetaById(idReceta:number): Observable<any>{
        return this._http.get(this.url + '/' + idReceta);
    }

}