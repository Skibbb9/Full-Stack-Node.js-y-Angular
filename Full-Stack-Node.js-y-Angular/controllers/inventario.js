const { response } = require("express");
const Libro = require("../model/libro"); // Modelo de Mongoose

// Crear libro
const crearLibro = async (req, res = response) => {
  const { titulo } = req.body;
  try {
    const libroExistente = await Libro.findOne({ titulo });
    if (libroExistente) {
      return res.status(400).json({
        success: false,
        msg: `El libro '${titulo}' ya existe en el inventario`,
      });
    }

    const libro = new Libro(req.body);
    await libro.save();

    return res.status(201).json({
      success: true,
      msg: "Libro creado",
      libro,
    });
  } catch (error) {
    console.error("Error al crear libro:", error);
    return res.status(500).json({
      success: false,
      msg: "Error",
    });
  }
};

// Listar libros
const getLibro = async (req, res = response) => {
  try {
    const libros = await Libro.find();
    return res.status(200).json({
      success: true,
      msg: "Lista de libros",
      libros,
    });
  } catch (error) {
    console.error("Error al obtener libros:", error);
    return res.status(500).json({
      success: false,
      msg: "Error al obtener libros",
    });
  }
};

// Detalle por ID
const getLibroDetalle = async (req, res = response) => {
  const { id } = req.params;
  try {
    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({
        success: false,
        msg: "Libro no encontrado",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "Detalle del libro",
      libro,
    });
  } catch (error) {
    console.error("Error al obtener el detalle del libro:", error);
    return res.status(500).json({
      success: false,
      msg: "Error al obtener el detalle del libro",
    });
  }
};

// Actualizar por ID
const actualizarLibro = async (req, res = response) => {
  const { id } = req.params;
  try {
    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({
        success: false,
        msg: "Libro no existe",
      });
    }

    const { titulo } = req.body;
    if (titulo && titulo !== libro.titulo) {
      const libroExistente = await Libro.findOne({ titulo });
      if (libroExistente) {
        return res.status(400).json({
          success: false,
          msg: `El libro '${titulo}' ya está registrado`,
        });
      }
    }

    const libroActualizado = await Libro.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      msg: "Libro actualizado",
      libro: libroActualizado,
    });
  } catch (error) {
    console.error("Error al actualizar libro:", error);
    return res.status(500).json({
      success: false,
      msg: "Error al actualizar libro",
    });
  }
};

// ELIMINAR por ID (nombre EXACTO: eliminarlibro)
const eliminarlibro = async (req, res = response) => {
  const { id } = req.params;
  try {
    const libro = await Libro.findById(id);
    if (!libro) {
      return res.status(404).json({
        success: false,
        msg: "Libro no existe",
      });
    }

    await Libro.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      msg: "Libro eliminado",
    });
  } catch (error) {
    console.error("Error al eliminar libro:", error);
    return res.status(500).json({
      success: false,
      msg: "Error al eliminar libro",
    });
  }
};

module.exports = {
  crearLibro,
  getLibro,
  getLibroDetalle,
  actualizarLibro,
  eliminarlibro, // <-- debe existir y estar escrito igual que en el router
};
