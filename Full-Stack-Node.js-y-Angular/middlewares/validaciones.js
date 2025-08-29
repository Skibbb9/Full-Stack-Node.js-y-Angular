const { response } = require("express"); 
const {validationResult} = require("express-validator"); //Importamos la funcion validationResult de express-validator para poder usarla en las validaciones

//Creamos una funcion middleware llamada validarCampos que recibe req, res y next como parametros
const validarCampos = (req, res = response, next) => { 
    const errors = validationResult(req); //Usamos la funcion validationResult para obtener los errores de validacion del request
    if (!errors.isEmpty()) { //Si hay errores de validcion
        return res.status(400).json({ //Retornamos un error 400 (Bad Request) indicando que hay errores de validacion
            success: false,
            errors: errors.array() //Usamos el metodo array() para convertir los errores en un array y poder enviarlos en la respuesta
            });
        }
        next(); //Si no hay errores de validacion, llamamos a next() para que continue| con el siguiente middleware o controlador
    }

    module.exports = {
        validarCampos
    };