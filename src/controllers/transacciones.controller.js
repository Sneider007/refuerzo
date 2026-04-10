import { validationResult } from 'express-validator';
import Transaccion from '../models/transacciones.js';

const handleValidation = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return true;
    }
    return false;
};

/** 📝 Crear transacción */
export const crearTransaccion = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const { id_cuenta, monto, tipo, descripcion } = req.body;

        const nuevaTransaccion = await Transaccion.create({
            id_cuenta,
            monto,
            tipo,
            descripcion
        });

        res.status(201).json({
            message: 'Transacción creada correctamente 💸',
            data: nuevaTransaccion
        });

    } catch (err) {
        console.error('ERROR CREAR:', err);
        next(err);
    }
};

/** 📄 Listar transacciones */
export const obtenerTransacciones = async (req, res, next) => {
    try {
        const transacciones = await Transaccion.find().sort({ timestamp: -1 });

        res.json(transacciones);
    } catch (err) {
        console.error('ERROR LISTAR:', err);
        next(err);
    }
};

/** 🔍 Obtener transacción por ID */
export const obtenerTransaccionPorId = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const transaccion = await Transaccion.findById(req.params.id);

        if (!transaccion) {
            return res.status(404).json({
                message: 'Transacción no encontrada'
            });
        }

        res.json(transaccion);

    } catch (err) {
        console.error('ERROR GET ID:', err);
        next(err);
    }
};

/** ✏️ Actualizar transacción */
export const actualizarTransaccion = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const transaccionActualizada = await Transaccion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!transaccionActualizada) {
            return res.status(404).json({
                message: 'Transacción no encontrada'
            });
        }

        res.json({
            message: 'Transacción actualizada correctamente ✏️',
            data: transaccionActualizada
        });

    } catch (err) {
        console.error('ERROR UPDATE:', err);
        next(err);
    }
};

/** 🗑️ Eliminar transacción */
export const eliminarTransaccion = async (req, res, next) => {
    try {
        if (handleValidation(req, res)) return;

        const transaccionEliminada = await Transaccion.findByIdAndDelete(req.params.id);

        if (!transaccionEliminada) {
            return res.status(404).json({
                message: 'Transacción no encontrada'
            });
        }

        res.json({
            message: 'Transacción eliminada correctamente 🗑️'
        });

    } catch (err) {
        console.error('ERROR DELETE:', err);
        next(err);
    }
};