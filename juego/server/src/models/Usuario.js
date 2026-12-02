// Desde la raiz del repositorio: cd juego/server && npm ci && npm run dev
// Este modelo lo carga la API; no se ejecuta directamente.

import mongoose from 'mongoose';
import compraSchema from './Compra.js';
import personajeSchema from './Personaje.js';

const usuarioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            minlength: 1
        },
        saldo: {
            type: Number,
            required: true,
            min: 0
        },
        personajes: {
            type: [personajeSchema],
            required: true,
            default: []
        },
        compras: {
            type: [compraSchema],
            required: true,
            default: []
        }
    },
    {
        collection: 'usuarios',
        versionKey: false,
        autoCreate: false,
        autoIndex: false,
        id: false
    }
);

export default mongoose.model('Usuario', usuarioSchema);