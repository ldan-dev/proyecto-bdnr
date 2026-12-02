// Desde la raiz del repositorio: cd juego/server && npm ci && npm run dev
// Este modelo lo carga la API; no se ejecuta directamente.

import mongoose from 'mongoose';

const accesorioSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            minlength: 1
        },
        categoria: {
            type: String,
            required: true,
            minlength: 1
        },
        potenciaDefensa: {
            type: Number,
            required: true,
            min: 0
        },
        costo: {
            type: Number,
            required: true,
            min: 0
        },
        activo: {
            type: Boolean,
            required: true
        }
    },
    {
        collection: 'accesorios',
        versionKey: false,
        autoCreate: false,
        autoIndex: false,
        id: false
    }
);

export default mongoose.model('Accesorio', accesorioSchema);