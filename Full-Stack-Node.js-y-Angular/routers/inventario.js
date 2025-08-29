// Importamos el Router de Express, que funciona como un mini-Express.
const { Router } = require("express");
// Importamos la función 'check' de 'express-validator' para validar campos.
const { check } = require("express-validator");
// Importamos las funciones del controlador 'inventario.js'.
const { crearLibro, getLibro, getLibroDetalle, actualizarLibro, eliminarlibro } = require("../controllers/inventario"); 
// Importamos el middleware 'validarCampos'.
const { validarCampos } = require("../middlewares/validaciones"); 

// Creamos la instancia del router.
const router = Router();



// GET: Para obtener la lista de todos los libros.
// Esta es la ruta para la lista completa.
// El controlador 'getLibro' se encarga de obtener todos los documentos.
router.get("/lists", getLibro);

// GET: Para obtener los detalles de un solo libro por su ID.
// Es crucial que esta ruta sea diferente a la anterior.
// El parámetro :id en la URL indica que será un valor dinámico.
router.get("/lists/:id", getLibroDetalle);

// POST: Para crear un nuevo libro.
// Usamos los middlewares para validar los campos antes de crear el libro.
router.post("/lists", [ 
    check("titulo", "Titulo Obligatorio").not().isEmpty(),
    check("autor", "Autor es obligatorio").not().isEmpty(),
   
    validarCampos // Middleware para manejar los errores de validación.
], crearLibro);

// PUT: Para actualizar un libro por su ID.
// Esta ruta también necesita un ID para saber qué libro actualizar.
router.put("/lists/:id", actualizarLibro);


router.delete("/lists/:id", eliminarlibro);

// Exportamos el router para que pueda ser usado en otros archivos, como 'index.js'.
module.exports = router;
