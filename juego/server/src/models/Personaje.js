// Desde la raiz del repositorio: cd juego/server && npm ci && npm run dev
// Es un esquema embebido en Usuario; no crea una coleccion propia.

import mongoose from 'mongoose';

const equipoSchema = new mongoose.Schema(
    {
        tipo: {
            type: String,
            required: true,
            enum: ['arma', 'accesorio']
        },
        articuloCatalogoId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        nombre: {
            type: String,
            required: true,
            minlength: 1
        },
        costoCompra: {
            type: Number,
            required: true,
            min: 0
        },
        potenciaDestruccion: {
            type: Number,
            required: true,
            min: 0
        },
        potenciaDefensa: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        versionKey: false,
        id: false
    }
);

const personajeSchema = new mongoose.Schema(
    {
        personajeCatalogoId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'PersonajeCatalogo',
            required: true
        },
        nombre: {
            type: String,
            required: true,
            minlength: 1
        },
        fechaAdquisicion: {
            type: Date,
            required: true
        },
        equipo: {
            type: [equipoSchema],
            required: true,
            default: []
        }
    },
    {
        versionKey: false,
        id: false
    }
);

export default personajeSchema;