import { Router } from 'express';

import {
    crearTransaccion,
    obtenerTransacciones,
    obtenerTransaccionPorId,
    actualizarTransaccion,
    eliminarTransaccion
} from '../controllers/transacciones.controller.js';

import {
    createTransaccionValidator,
    updateTransaccionValidator,
    idValidator
} from '../validators/transacciones.validator.js';

const router = Router();

/**
 * Rutas CRUD:
 */

// 📄 Listar
router.get('/', obtenerTransacciones);

// 📝 Crear
router.post('/', createTransaccionValidator, crearTransaccion);

// 🔍 Obtener por ID
router.get('/:id', idValidator, obtenerTransaccionPorId);

// ✏️ Actualizar
router.put('/:id', idValidator, updateTransaccionValidator, actualizarTransaccion);

// 🗑️ Eliminar
router.delete('/:id', idValidator, eliminarTransaccion);

export default router;