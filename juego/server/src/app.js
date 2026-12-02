// Desde la raiz del repositorio: cd juego/server
// Instalar dependencias: npm ci
// Copiar .env.example a .env, configurar MongoDB y arrancar: npm run dev

import dotenv from 'dotenv';
import express from 'express';
import { connectDB } from './config/db.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({ estado: 'ok' });
});

async function startServer() {
    try {
        await connectDB();
        app.listen(port, () => {
            console.log(`Servidor Express escuchando en http://localhost:${port}`);
        });
    } catch (error) {
        console.error('No se pudo iniciar el servidor o conectar con MongoDB:', error);
        process.exitCode = 1;
    }
}

startServer();