import mongoose from 'mongoose';
import JWT from 'jsonwebtoken';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { Response } from 'express';

dayjs.extend(localizedFormat);
dayjs.locale('es');

function validateObjectId(id: string, response: Response) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('El Id no es Valido'.toUpperCase());

        return response.status(400).json({
            message: error.message,
            type: 'error',
        });
    }
}

function handleNotFoundError(message: string, response: Response) {
    const error = new Error(message.toUpperCase());

    return response.status(404).json({
        message: error.message,
        type: 'error',
    });
}

function handleInternalServerError(message: string, response: Response) {
    const error = new Error(message.toUpperCase());

    return response.status(500).json({
        message: error.message,
        type: 'error',
    });
}

const uniqueId = (): string =>
    Date.now().toString(32) + Math.random().toString(32).substring(2);

const generateJWT = (id: string | mongoose.Types.ObjectId): string =>
    JWT.sign({ id }, process.env.JWT_SECRET as string, { expiresIn: '30d' });

function formatDate(date: Date | string): string {
    return dayjs(date).format('LL');
}

export {
    validateObjectId,
    handleNotFoundError,
    handleInternalServerError,
    uniqueId,
    generateJWT,
    formatDate,
};
