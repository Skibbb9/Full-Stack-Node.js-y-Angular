//Esta interface se usa para asegurarte de que cuando creas un libro en tu código, le estás dando los datos correctos.
export interface Libro {

_id?: string;
titulo: string;
autor: string;
publicacion: string;
editorial: string;
categoria: string;
sede: string;
createAt?: string;
updatedAt?: string;

}

// Esta interface se usa para definir la estructura de la respuesta que esperas recibir del servidor cuando haces operaciones relacionadas con libros, como obtener una lista de libros o los detalles de un libro específico.
export interface LibroResponse {
    libros?: Libro[];
    libro?: Libro;
    message?: string;
    success: boolean;
}