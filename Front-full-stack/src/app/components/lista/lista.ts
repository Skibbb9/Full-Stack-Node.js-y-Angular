// logica del componente
import { Component, computed, inject } from '@angular/core';
import { LibroService } from '../../services/libro';
import { Libro } from '../../../interfaces/libro.interfaces';
import { signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-lista',
  imports: [FormsModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css'
})
export class Lista {
 libroService = inject(LibroService);

 mostrarFormulario = signal(false);
  guardando = signal(false);
  eliminando = signal <string | null>(null);
 //Esto va a limpiar el formulario cuandose crea el libro
  errorCreacion = signal<string | null>(null);


 nuevoLibro: Libro = {
  titulo: "",
  autor: "",
  publicacion: "",
  editorial: "",
  categoria: "",
  sede: "",
  _id: undefined,
  createAt: undefined,
  updatedAt: undefined

 }

  libros = computed(() =>{
    const response = this.libroService.librosResource.value();
    return response.libros || [];
  })

  isLoadingLibros = computed(() => {
    return this.libroService.librosResource.isLoading();
  });

  hasErrorLibros = computed(() => {
    return this.libroService.librosResource.error();
  });

  guardarlibro(){
    if(this.guardando()) return;
    this.guardando.set(true);
    this.errorCreacion.set(null);

    this.libroService.crearLibro(this.nuevoLibro).subscribe({
      next: (response: any) => {
        if (response.ok){
          this.cancelarFormulario();
          this.libroService.refetchLibros
        }
      }
    });
    }
  
  

  cancelarFormulario(){
    this.mostrarFormulario.set(false);
    this.errorCreacion.set(null);
    this.nuevoLibro = {
      titulo: "",
      autor: "",
      publicacion: "",
      editorial: "",
      categoria: "",
      sede: "",
      _id: undefined,
      createAt: undefined,
      updatedAt: undefined

    };
    
  }

  verDetalle(libro: any){

  }

  eliminarLibro(Libro: any) {
    
  }

  formatDate(dateString: string): string{
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

}
