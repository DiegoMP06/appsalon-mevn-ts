import express from 'express';
import authMiddleware from '../middleware/authMiddleware';
import { getUserAppointments } from '../controllers/UserController';
import { param } from 'express-validator';

const router = express.Router();

router
    .route('/:user/appointments')
    .get(
        param('user')
            .trim()
            .notEmpty()
            .withMessage('El id es requerido')
            .isMongoId()
            .withMessage('El id es invalido'),
        authMiddleware,
        getUserAppointments,
    );

export default router;
