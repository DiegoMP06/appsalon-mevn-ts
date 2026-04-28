import { RequestHandler } from 'express';
import Service from '../models/Service';
import {
    validateObjectId,
    handleNotFoundError,
    handleInternalServerError,
} from '../utils';
import logger from '../config/logger';

const getServices: RequestHandler = async (request, response) => {
    try {
        const services = await Service.find();

        response.json(services);
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);

        handleInternalServerError(
            'Ocurrió un Error al Obtener los Servicios',
            response,
        );
    }
};

const createService: RequestHandler = async (request, response) => {
    try {
        const service = new Service(request.body);
        await service.save();

        response.json({
            message: `El Servicio se Creo Correctamente`.toUpperCase(),
            type: 'success',
        });
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al Crear el Servicio',
            response,
        );
    }
};

const getService: RequestHandler = async (request, response) => {
    const { id } = request.params;
    if (validateObjectId(id as string, response)) return;
    const service = await Service.findById(id);
    if (!service)
        return handleNotFoundError('Servicio No Encontrado', response);

    response.json(service);
};

const updateService: RequestHandler = async (request, response) => {
    const { id } = request.params;
    if (validateObjectId(id as string, response)) return;
    const service = await Service.findById(id);
    if (!service)
        return handleNotFoundError('Servicio No Encontrado', response);

    service.name = request.body.name || service.name;
    service.price = request.body.price || service.price;

    try {
        await service.save();

        response.json({
            message: `El Servicio se Actualizo Correctamente`.toUpperCase(),
            type: 'success',
        });
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al Actualizar el Servicio',
            response,
        );
    }
};

const deleteService: RequestHandler = async (request, response) => {
    const { id } = request.params;
    if (validateObjectId(id as string, response)) return;
    const service = await Service.findById(id);
    if (!service)
        return handleNotFoundError('Servicio No Encontrado', response);

    try {
        await service.deleteOne();

        response.json({
            message: `El Servicio se Elimino Correctamente`.toUpperCase(),
            type: 'success',
        });
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al Eliminar el Servicio',
            response,
        );
    }
};

export { getServices, createService, getService, updateService, deleteService };
