// Desde la raiz del repositorio: cd juego/server
// Instalar dependencias: npm ci
// Copiar .env.example a .env, configurar MongoDB y arrancar: npm run dev

import dotenv from 'dotenv';
import express from 'express';
import { fileURLToPath } from 'node:url';
import { connectDB } from './config/db.js';
import catalogoRoutes from './routes/catalogo.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import comprasRoutes from './routes/compras.routes.js';
import {manejadorErrores} from './middlewares/errorHandler.js';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({ estado: 'ok' });
});

// Rutas API
app.use('/api/catalogo', catalogoRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/compras', comprasRoutes);

// Vue y la API comparten el mismo servidor HTTP.
app.use(express.static(fileURLToPath(new URL('../../client/dist/', import.meta.url))));

// Ruta para el manejador de errores
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));
app.use(manejadorErrores);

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