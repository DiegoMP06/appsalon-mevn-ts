import express from 'express';
import {
    register,
    verifyAccount,
    login,
    user,
    forgotPassword,
    verifyPasswordResetToken,
    updatePassword,
    admin,
} from '../controllers/AuthController';
import authMiddleware from '../middleware/authMiddleware';
import { body, param } from 'express-validator';
import { handleInputErrors } from '../middleware/validationMiddleware';

const router = express.Router();

router.post(
    '/register',
    body('name').notEmpty().trim().withMessage('El nombre es requerido'),
    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    body('password')
        .trim()
        .notEmpty()
        .withMessage('El password es requerido')
        .isLength({ min: 8 })
        .withMessage('El Password debe tener al menos 8 caracteres'),
    body('password_confirm').custom((input, meta) => {
        if (input !== meta.req.body.password) {
            throw new Error('Los passwords no coinciden');
        }
        return true;
    }),
    handleInputErrors,
    register,
);

router.get(
    '/verify/:token',
    param('token').trim().notEmpty().withMessage('El token es requerido'),
    handleInputErrors,
    verifyAccount,
);

router.post(
    '/login',
    body('email').trim().notEmpty().withMessage('El email es requerido'),
    body('password').trim().notEmpty().withMessage('El password es requerido'),
    handleInputErrors,
    login,
);

router.post(
    '/forgot-password',
    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es requerido')
        .isEmail()
        .withMessage('El email no es válido'),
    handleInputErrors,
    forgotPassword,
);

router
    .route('/forgot-password/:token')
    .get(
        param('token').trim().notEmpty().withMessage('El token es requerido'),
        handleInputErrors,
        verifyPasswordResetToken,
    )
    .post(
        param('token').trim().notEmpty().withMessage('El token es requerido'),
        body('password')
            .trim()
            .notEmpty()
            .withMessage('El password es requerido')
            .isLength({ min: 8 })
            .withMessage('El Password debe tener al menos 8 caracteres'),
        body('password_confirm').custom((input, meta) => {
            if (input !== meta.req.body.password) {
                throw new Error('Los passwords no coinciden');
            }
            return true;
        }),
        handleInputErrors,
        updatePassword,
    );

router.get('/user', authMiddleware, user);
router.get('/admin', authMiddleware, admin);

export default router;
