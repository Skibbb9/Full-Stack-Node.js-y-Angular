const { Schema, model } = require("mongoose"); 

const LibroSchema = new Schema({ //Solo podemos trabajat si tiene titulo para que se pueda registar a la base de datos
    titulo: {
        type: String,
        required: true,
        unique: true //Es para indicar que no puede a ver dos libros con el mismo titulo
    },

    autor: {
        type: String,
        required: true
    },
    publicacion: {
        type: String, 
        
        
    },

    editorial: {
        type: String,
        

    }, 
    categoria: {
        type: String,

    }, 
    sede: {
        type: String,
    }
},   {
        timestamps: true //Nos crea dos campos mas en la base de datos createdAt y updateAt
    
});

LibroSchema.method("toJSON", function(){ //Este metodo es para eliminar campos que no queremos que se muestren cuando hacemos una consulta a la base de datos
    const { __v, _id, ...object} = this.toObject();  //Eliminamos el campo __v y _id y lo demas lo guardamos en object
    
    return object;
});

module.exports = model("libro", LibroSchema); //Exportamos el modelo con el nombre libro y el esquema LibroSchema