// Este archivo define las rutas de tu aplicación, es decir, qué componente se muestra para cada URL.
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        //Cuando el usuario navegue a /lists, angular va mostrar el componente lista, solo ocurre en el momento que se necesite
        path: 'lists',
        loadComponent: () => import('./components/lista/lista').then(m => m.Lista)
    },
    {
        //Cuando el usuario navegue a /libro, angular va mostrar el componente libro, solo ocurre en el momento que se necesite
        path: "lists/:id",
        loadComponent: () => import('./components/libro/libro').then(m => m.Libro)
    },
    {
        // Cuando un usuario entra a tu aplicación, es automáticamente redirigido a la página de la lista.
        path: '',
        redirectTo: '/lists',
        pathMatch: 'full'
    },
    {
        //Si un usuario intenta navegar a una URL que no existe en tu aplicación (por ejemplo, http://localhost:4200/pagina-que-no-existe), esta ruta lo redirigirá de vuelta a la página de la lista (/lists
        path: "**",
        redirectTo: "/lists"
    }

];
