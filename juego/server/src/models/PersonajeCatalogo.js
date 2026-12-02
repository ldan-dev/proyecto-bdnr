// Desde la raiz del repositorio: cd juego/server && npm ci && npm run dev
// Este modelo lo carga la API; no se ejecuta directamente.

import mongoose from 'mongoose';

const personajeCatalogoSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            minlength: 1
        },
        descripcion: {
            type: String,
            required: true
        },
        activo: {
            type: Boolean,
            required: true
        }
    },
    {
        collection: 'personajesCatalogo',
        versionKey: false,
        autoCreate: false,
        autoIndex: false,
        id: false
    }
);

export default mongoose.model('PersonajeCatalogo', personajeCatalogoSchema);