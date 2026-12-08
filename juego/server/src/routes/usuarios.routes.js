// Usuarios Routes - VML
/*
Se hace un solo archivo de rutas para usuarios, esto porque personajes
es un arreglo embebido dentro de usuarios. Por lo que se importa tanto 
usuarios.controller.js como personajes.controller.js en usuarios.routes.js
(Así siguiendo la estructura vista en clase)
*/

import {Router} from 'express';
import * as usuarios from '../controllers/usuarios.controller.js';
import * as personajes from '../controllers/personajes.controller.js';

const router = Router();

// Usuarios
router.get('/', usuarios.listar);
router.get('/:id', usuarios.obtener);
router.put('/:id', usuarios.actualizar);

// Personajes 
router.get('/:usuarioId/personajes', personajes.listar);
router.post('/:usuarioId/personajes', personajes.agregar);
router.get('/:usuarioId/personajes/:personajeId', personajes.obtener);
router.delete('/:usuarioId/personajes/:personajeId', personajes.eliminar);

export default router;