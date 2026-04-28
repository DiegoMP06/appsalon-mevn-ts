import colors from 'colors';
import cors, { CorsOptions } from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { db } from './config/db';
import logger from './config/logger';
import appointmentRoutes from './routes/appointmentRoutes';
import authRoutes from './routes/authRoutes';
import servicesRoutes from './routes/servicesRoutes';
import userRoutes from './routes/userRoutes';
import morgan from 'morgan';

dotenv.config();

const app = express();

app.use(express.json());

db();

const whitelist =
    process.argv[2] === '--postman'
        ? [process.env.FRONTEND_URL, undefined]
        : [process.env.FRONTEND_URL];

const optionsCors: CorsOptions = {
    origin: function (origin, callback) {
        if (whitelist.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Error de Cors'));
        }
    },
};
app.use(cors(optionsCors));

app.use(morgan('dev'));

app.use('/api/services', servicesRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    logger.info(
        colors.blue.bold(
            `El Servidor se esta ejecutando en el puerto: ${PORT}`,
        ),
    );
});
