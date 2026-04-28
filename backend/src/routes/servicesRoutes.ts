import { body, param } from 'express-validator';
import {
    getServices,
    createService,
    getService,
    updateService,
    deleteService,
} from '../controllers/ServiceController';
import express from 'express';
import { handleInputErrors } from '../middleware/validationMiddleware';

const router = express.Router();

router
    .route('/')
    .get(getServices)
    .post(
        body('name').trim().notEmpty().withMessage('El nombre es requerido'),
        body('price')
            .trim()
            .notEmpty()
            .withMessage('El precio es requerido')
            .isNumeric()
            .withMessage('El precio debe ser un número'),
        handleInputErrors,
        createService,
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
        getService,
    )
    .put(
        param('id')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        body('name').trim().notEmpty().withMessage('El nombre es requerido'),
        body('price')
            .trim()
            .notEmpty()
            .withMessage('El precio es requerido')
            .isNumeric()
            .withMessage('El precio debe ser un número'),
        handleInputErrors,
        updateService,
    )
    .delete(
        param('id')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        handleInputErrors,
        deleteService,
    );

export default router;
