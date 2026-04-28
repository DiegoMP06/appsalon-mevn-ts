import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { RequestHandler } from 'express';
import logger from '../config/logger';
import {
    sendEmailCancelAppointment,
    sendEmailNewAppointment,
    sendEmailUpdateAppointment,
} from '../emails/appointmentEmailService';
import Appointment from '../models/Appointment';
import {
    formatDate,
    handleInternalServerError,
    handleNotFoundError,
    validateObjectId,
} from '../utils';

dayjs.extend(customParseFormat);

const getAppointmentsByDate: RequestHandler = async (request, response) => {
    const { date } = request.query;

    const newDate = dayjs(date as string, 'DD/MM/YYYY', true);

    if (!newDate.isValid()) {
        const error = new Error('Fecha Invalida'.toUpperCase());

        return response.status(400).json({
            message: error.message,
            type: 'error',
        });
    }

    const start = newDate.startOf('day').toDate();
    const end = newDate.endOf('day').toDate();

    const appointments = await Appointment.find({
        date: {
            $gte: start,
            $lte: end,
        },
    }).select('time');

    response.json(appointments);
};

const createAppointment: RequestHandler = async (request, response) => {
    const appointment = request.body;
    appointment.user = request.user!._id.toString();

    try {
        const newAppointment = new Appointment(appointment);
        const result = await newAppointment.save();
        await sendEmailNewAppointment({
            date: formatDate(result.date),
            time: result.time,
        });

        response.json({
            message: 'Cita Creada Correctamente'.toUpperCase(),
            type: 'success',
        });
    } catch {
        handleInternalServerError(
            'Ocurrió un Error al Crear la Cita',
            response,
        );
    }
};

const getAppointment: RequestHandler = async (request, response) => {
    const { id } = request.params;

    validateObjectId(id as string, response);

    try {
        const appointment = await Appointment.findById(id).populate('services');

        if (!appointment) {
            return handleNotFoundError('Cita No Encontrada', response);
        }

        if (appointment.user.toString() !== request.user!._id.toString()) {
            const error = new Error('Acceso No Autorizado'.toUpperCase());

            return response.status(403).json({
                message: error.message,
                type: 'error',
            });
        }

        response.json(appointment);
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al obtener la Cita',
            response,
        );
    }
};

const updateAppointment: RequestHandler = async (request, response) => {
    const { id } = request.params;

    validateObjectId(id as string, response);

    try {
        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return handleNotFoundError('Cita No Encontrada', response);
        }

        if (appointment.user.toString() !== request.user!._id.toString()) {
            const error = new Error('Acceso No Autorizado'.toUpperCase());

            return response.status(403).json({
                message: error.message,
                type: 'error',
            });
        }

        const { date, time, services, amount } = request.body;

        appointment.date = date || appointment.date;
        appointment.time = time || appointment.time;
        appointment.services = services || appointment.services;
        appointment.amount = amount || appointment.amount;

        const result = await appointment.save();

        await sendEmailUpdateAppointment({
            date: formatDate(result.date),
            time: result.time,
        });

        response.json({
            message: 'Cita Actualizada Correctamente'.toUpperCase(),
            type: 'success',
        });
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al Actualizar la Cita',
            response,
        );
    }
};

const deleteAppointment: RequestHandler = async (request, response) => {
    const { id } = request.params;
    validateObjectId(id as string, response);

    try {
        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return handleNotFoundError('Cita No Encontrada', response);
        }

        if (appointment.user.toString() !== request.user!._id.toString()) {
            const error = new Error('Acceso No Autorizado'.toUpperCase());

            return response.status(403).json({
                message: error.message,
                type: 'error',
            });
        }

        await appointment.deleteOne();

        await sendEmailCancelAppointment({
            date: formatDate(appointment.date),
            time: appointment.time,
        });

        response.json({
            message: 'Cita Eliminada Correctamente'.toUpperCase(),
            type: 'success',
        });
    } catch (error) {
        logger.error(`Error: ${(error as Error).message}`);
        handleInternalServerError(
            'Ocurrió un Error al Eliminar la Cita',
            response,
        );
    }
};

export {
    createAppointment,
    deleteAppointment,
    getAppointment,
    getAppointmentsByDate,
    updateAppointment,
};
