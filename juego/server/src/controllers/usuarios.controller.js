// Usuarios Controller - VML

import Usuario from '../models/Usuario.js';

// Por si no sale el jugador
const noEncontrado = (res) => res.status(404).json({mensaje: 'Jugador no encontrado'});

// Para listar usuarios o jugador principal :D
export const listar = async (req, res) => {
    const usuarios = await Usuario.find().sort({nombre: 1})
    res.json(usuarios)
}

// Obtener toda la info de un usuario/jugador
export const obtener = async (req, res) => {
    const usuario = await Usuario.findById(req.params.id);
    if(!usuario)
        return res.status(404).json({mensaje: 'Usuario no encontrado'})
    res.json(usuario);
}

// Para actualizar
export const actualizar = async (req, res) => {
    const {personajes, compras, ...resto} = req.body;
    const cambios = {$set: resto};

    const usuario = await Usuario.findByIdAndUpdate(req.params.id, cambios, {
        new: true,
        runValidators: true
    });

    if(!usuario)
        return res.status(404).json({mensaje: 'Usuario no encontrado'});
    res.json(usuario)
}