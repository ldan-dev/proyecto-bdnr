// Desde la raiz del repositorio: cd juego/server
// Instalar dependencias y arrancar el servidor: npm ci && npm run dev
// Este modulo lo importa app.js; no se ejecuta directamente.

import mongoose from 'mongoose';

export async function connectDB() {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bd_juego';
    await mongoose.connect(uri);
    console.log('Conectado a MongoDB: bd_juego');
}