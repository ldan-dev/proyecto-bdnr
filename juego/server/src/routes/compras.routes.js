import {Router} from 'express';
import * as compras from '../controllers/compras.controller.js';

const router = Router();

// Comprar artículos
router.post('/', compras.comprarArticulos);

// Vender un artículo
router.delete('/:personajeId/equipo/:equipoId', compras.venderArticulo);

// Consultar compras por fecha
router.get('/fecha', compras.consultarComprasPorFecha);

// Consultas adicionales
router.get('/mas-utilizados', compras.obtenerArticulosMasUtilizados);
router.get('/inversion-personaje', compras.obtenerInversionPorPersonaje);

export default router;