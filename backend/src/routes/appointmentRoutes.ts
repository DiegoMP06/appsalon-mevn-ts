import express from 'express';
import {
    createAppointment,
    getAppointmentsByDate,
    getAppointment,
    updateAppointment,
    deleteAppointment,
} from '../controllers/AppointmentController';
import authMiddleware from '../middleware/authMiddleware';
import { body, param, query } from 'express-validator';
import { handleInputErrors } from '../middleware/validationMiddleware';
import dayjs from 'dayjs';

const router = express.Router();

router
    .route('/')
    .get(
        query('date')
            .trim()
            .notEmpty()
            .withMessage('La fecha es requerida')
            .isDate({ format: 'DD/MM/YYYY' })
            .withMessage('La fecha es invalida'),
        handleInputErrors,
        authMiddleware,
        getAppointmentsByDate,
    )
    .post(
        body('date')
            .trim()
            .notEmpty()
            .withMessage('La fecha es requerida')
            .isISO8601()
            .withMessage('La fecha es invalida')
            .custom((value) => {
                const date = dayjs(value);
                if (!date.isValid()) {
                    throw new Error('La fecha es invalida');
                }
                if (date.isBefore(dayjs(), 'day')) {
                    throw new Error(
                        'No puedes programar citas en fechas pasadas',
                    );
                }
                return true;
            }),
        body('time')
            .trim()
            .notEmpty()
            .withMessage('El horario es requerido')
            .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
            .withMessage('El formato de hora es invalido'),
        body('amount')
            .trim()
            .notEmpty()
            .withMessage('El monto es requerido')
            .isNumeric()
            .withMessage('El monto es invalido'),
        body('services')
            .isArray({ min: 1 })
            .withMessage('Los servicios son requeridos'),
        handleInputErrors,
        authMiddleware,
        createAppointment,
    );

router
    .route('/:id')
    .get(
        param('id')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        handleInputErrors,
        authMiddleware,
        getAppointment,
    )
    .put(
        param('id')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        body('date')
            .trim()
            .notEmpty()
            .withMessage('La fecha es requerida')
            .isISO8601()
            .withMessage('La fecha es invalida')
            .custom((value) => {
                const date = dayjs(value);
                if (!date.isValid()) {
                    throw new Error('La fecha es invalida');
                }
                if (date.isBefore(dayjs(), 'day')) {
                    throw new Error(
                        'No puedes programar citas en fechas pasadas',
                    );
                }
                return true;
            }),
        body('time').trim().notEmpty().withMessage('El horario es requerido'),
        body('amount')
            .trim()
            .notEmpty()
            .withMessage('El monto es requerido')
            .isNumeric()
            .withMessage('El monto es invalido'),
        body('services')
            .isArray({ min: 1 })
            .withMessage('Los servicios son requeridos'),
        handleInputErrors,
        authMiddleware,
        updateAppointment,
    )
    .delete(
        param('id')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        handleInputErrors,
        authMiddleware,
        deleteAppointment,
    );

export default router;
