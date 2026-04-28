import dotenv from 'dotenv';
import colors from 'colors';
import { db } from '../config/db';
import Service from '../models/Service';
import { services } from './beautyServices';
import logger from '../config/logger';

dotenv.config();

(async () => {
    await db();
})();

async function seedDB() {
    try {
        await Service.insertMany(services);
        logger.info(colors.green.bold('Se Agregaron los Datos Correctamente'));
        process.exit();
    } catch (error) {
        logger.error(colors.red.bold((error as Error).message));
        process.exit(1);
    }
}

async function clearDB() {
    try {
        await Service.deleteMany();
        logger.info(
            colors.yellow.bold('Se Eliminaron los Datos Correctamente'),
        );
        process.exit();
    } catch (error) {
        logger.error(colors.red.bold((error as Error).message));
        process.exit(1);
    }
}

if (process.argv[2] === '--import') {
    seedDB();
} else {
    clearDB();
}
