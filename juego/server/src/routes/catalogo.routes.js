
import { Router } from 'express';
import { personajes, armas, accesorios } from '../controllers/catalogo.controller.js';

const router = Router();

// Personajes del catálogo
router.get('/personajes', personajes.listar);
router.post('/personajes', personajes.crear);
router.get('/personajes/:id', personajes.obtener);
router.put('/personajes/:id', personajes.actualizar);
router.delete('/personajes/:id', personajes.eliminar);

// Armas
router.get('/armas', armas.listar);
router.post('/armas', armas.crear);
router.get('/armas/:id', armas.obtener);
router.put('/armas/:id', armas.actualizar);
router.delete('/armas/:id', armas.eliminar);

// Accesorios
router.get('/accesorios', accesorios.listar);
router.post('/accesorios', accesorios.crear);
router.get('/accesorios/:id', accesorios.obtener);
router.put('/accesorios/:id', accesorios.actualizar);
router.delete('/accesorios/:id', accesorios.eliminar);

export default router;
