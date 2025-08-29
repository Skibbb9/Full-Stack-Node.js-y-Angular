const express = require("express");//Estamos llamando la libreria que instalamos sirve como una ayuda da herramienta y funciones
const cors = require("cors"); //Es un paquete de node.js que proporciona un middleware para habilitar CORS (Cross-Origin Resource Sharing) en aplicaciones Express. CORS es un mecanismo de seguridad que permite o restringe las solicitudes realizadas desde un dominio diferente al dominio del servidor.
const { dbCONN } = require("./database/db");
//Crear Servidor
const app = express(); //Linea de codigo muy fundamental, se usa casi siempre
dbCONN(); //Conectamos a la base de datos

app.use(cors()); //Configurar CORS para permitir solicitudes desde el frontend

app.use(express.json()); //Este middleware es para que el servidor pueda entender los datos que le enviamos en formato JSON desde el cliente

app.use('', require("./routers/inventario"));


// //Creando la primera ruta o end pont 
// app.get("/", (req, res) => { //App.get significa que quiero usar la peticion GET y el "/" estoy diciendo que quiero manejar las peticiones de la ruta principal, tambien req y res se llama automaticamente al hacer un get ya que estamos haciendo un req que pedimos informacion al cliente y res que es response condtuyr y enviar las respues
    
//     res.status(404).json({ // "Cuando un cliente haga una petición GET a la ruta /1, voy a responderle con un código de estado 404 para indicarle que la ruta no existe, y le enviaré un objeto JSON que dice que la operación success fue false y que el mensaje es Not Found."
//         success: false,
//         msg: "Not Found"
//     }); 
// });


//Tambien linea fundamental
app.listen(process.env.PORT, () => { // Este es el comando que le dice a tu aplicación (la que creaste con const app = express();) que "se encienda" y empiece a escuchar peticiones de los clientes.
  console.log(`Example app listening on port`, process.env.PORT);//Esta es la función que imprime un mensaje en la consola o terminal desde donde ejecutaste el servidor (por ejemplo, con el comando node). Es un mensaje para el desarrollador, no para el usuario.


});

//Nodemon ayuda a recetear en automatico