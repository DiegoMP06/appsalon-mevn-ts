import mongoose from 'mongoose';
import colors from 'colors';
import logger from './logger';
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']); // <--- Agrega esto antes de conectar a la DB

export const db = async () => {
    try {
        const db = await mongoose.connect(process.env.MONGO_URI || '');
        const url = `${db.connection.host}:${db.connection.port}`;
        logger.info(
            colors.cyan.bold(`MongoDB se Conecto Correctamente en: ${url}`),
        );
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        process.exit(1);
    }
};
