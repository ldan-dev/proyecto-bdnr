// Desde la raiz del repositorio: cd juego/server && npm ci && npm run dev
// Es un esquema embebido en Usuario; no crea una coleccion propia.

import mongoose from 'mongoose';

const articuloCompraSchema = new mongoose.Schema(
    {
        equipoId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        personajeId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        personajeNombre: {
            type: String,
            required: true,
            minlength: 1
        },
        tipo: {
            type: String,
            required: true,
            enum: ['arma', 'accesorio']
        },
        articuloCatalogoId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true
        },
        articuloNombre: {
            type: String,
            required: true,
            minlength: 1
        },
        costo: {
            type: Number,
            required: true,
            min: 0
        }
    },
    {
        _id: false,
        versionKey: false,
        id: false
    }
);

const compraSchema = new mongoose.Schema(
    {
        fecha: {
            type: Date,
            required: true
        },
        articulos: {
            type: [articuloCompraSchema],
            required: true,
            default: []
        }
    },
    {
        versionKey: false,
        id: false
    }
);

export default compraSchema;