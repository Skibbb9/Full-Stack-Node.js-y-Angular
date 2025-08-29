const mongoose = require ("mongoose"); //Exportamos la libreria MONGOOSE que sirve para comunicarte con una base de datos de MONGOdb

//Conectamos a mongo db
const dbCONN = async () => {
    try {
        mongoose.set("strictQuery", true); //Esta linea es para evitar un warning que sale en la consola
        await mongoose.connect(process.env.db_CONN); //Conectamos a la base de datos, el await es para que espere a que se conecte y no siga con el codigo
        console.log("DB connected");
    } catch (error) {
        console.log("DB error", error);
        process.exit(1);
    }
}

module.exports = {dbCONN};