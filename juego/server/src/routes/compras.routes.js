// Compras Routes - DLGZ
/*
En este archivo colocamos todas las rutas de compras, ventas y consultas del
jugador, conectadas directo a las funciones de compras.controller.js
(siguiendo la misma estructura de rutas que vimos en clase).
*/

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