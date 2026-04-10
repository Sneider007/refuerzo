import { body, param } from 'express-validator';

/** 🔍 Validar ID */
export const idValidator = [
    param('id')
        .isMongoId()
        .withMessage('ID no válido'),
];

/** 📝 Crear transacción */
export const createTransaccionValidator = [
    body('id_cuenta')
        .trim()
        .notEmpty()
        .withMessage('El id de la cuenta es obligatorio'),

    body('monto')
        .notEmpty()
        .withMessage('El monto es obligatorio')
        .isDecimal()
        .withMessage('El monto debe ser un número válido')
        .custom(value => parseFloat(value) > 0)
        .withMessage('El monto debe ser mayor a 0'),

    body('tipo')
        .notEmpty()
        .withMessage('El tipo es obligatorio')
        .isIn(['Débito', 'Crédito'])
        .withMessage('El tipo debe ser Débito o Crédito'),

    body('descripcion')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar 200 caracteres')
];

/** ✏️ Actualizar transacción */
export const updateTransaccionValidator = [
    ...idValidator,

    body('id_cuenta')
        .optional()
        .trim(),

    body('monto')
        .optional()
        .isDecimal()
        .withMessage('El monto debe ser un número válido')
        .custom(value => parseFloat(value) > 0)
        .withMessage('El monto debe ser mayor a 0'),

    body('tipo')
        .optional()
        .isIn(['Débito', 'Crédito'])
        .withMessage('El tipo debe ser Débito o Crédito'),

    body('descripcion')
        .optional()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar 200 caracteres')
];