// Los servicios son clases que encapsulan la lógica de negocio, la comunicación con APIs externas o la manipulación de datos. Se usan para compartir lógica entre diferentes componentes.
import { Injectable } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { inject } from '@angular/core';
import { LibroResponse } from '../../interfaces/libro.interfaces';
import { Libro } from '../../interfaces/libro.interfaces';
@Injectable({
  providedIn: 'root'
})
export class LibroService { //Aqui defines tu servicio, al que e llamdo Libro
  http = inject(HttpClient); //Inyectamos el servicio HttpClient en tu clase.
  base_url = environment.url; //Estamos obteniendo la URL base de mi API, desde el archivo environments.development

  private dataUrl = `${this.base_url}lists`; //Creamos la URL completa para acceder a la lista de libros en la API.

  librosResource =
   httpResource //Permite crear un objecto  que se encarga de la comunicacion con la api
   <LibroResponse> // le dice a TypeScript que la respuesta de tu API tendrá la forma que definiste en la interfaz LibroResponse.
   (() => this.dataUrl, { //Definimos el recurso HTTP para obtener la lista de libros.
    defaultValue: { libros: [], success: true} //e das un valor inicial al recurso. Esto es útil para que tu aplicación tenga datos por defecto mientras espera la respuesta de la API.
  } );

    //Detalle como libro especifico

    libroDetalleResoursce = (id: () => string) => httpResource<LibroResponse>(() => {
      const _id =id();
      return _id? `${this.dataUrl}/${_id}` : undefined;
    });

    crearLibro (data: Libro) {
      return this.http.post<LibroResponse>(this.dataUrl, data);

    }

    refetchLibros(){
      this.librosResource.reload();
    }

}
