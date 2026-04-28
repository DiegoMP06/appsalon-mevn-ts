import api, { isApiError } from "@/lib/api";
import { AppointmentSchema, TimeAppointmentsSchema, UserAppointmentsSchema } from "@/schemas";
import type { APIMessage, Appointment, DraftAppointment, User } from "@/types";

export default {
    async create(data: DraftAppointment) {
        try {
            const response = await api.post<APIMessage>("/appointments", data);

            return {
                data: response.message,
                error: false,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo obtener los servicios",
                error: true,
            };
        }
    },
    async getByDate(date: string) {
        try {
            const response = await api.get(`/appointments?date=${date}`);

            const userData = TimeAppointmentsSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener las citas",
                error: true,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo obtener las citas",
                error: true,
            };
        }
    },
    async getUserAppointments(userId: User["_id"]) {
        try {
            const response = await api.get(`/users/${userId}/appointments`);

            const userData = UserAppointmentsSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener las citas",
                error: true,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo obtener las citas",
                error: true,
            };
        }
    },
    async getById(id: Appointment["_id"]) {
        try {
            const response = await api.get(`/appointments/${id}`);

            const userData = AppointmentSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener la cita",
                error: true,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo obtener la cita",
                error: true,
            };
        }
    },
    async update(id: Appointment["_id"], data: DraftAppointment) {
        try {
            const response = await api.put<APIMessage>(`/appointments/${id}`, data);

            return {
                data: response.message,
                error: false,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo actualizar la cita",
                error: true,
            };
        }
    },
    async delete(id: Appointment["_id"]) {
        try {
            const response = await api.delete<APIMessage>(`/appointments/${id}`);

            return {
                data: response.message,
                error: false,
            };
        } catch (error) {
            if (isApiError(error)) {
                return {
                    data: error.message,
                    error: true,
                };
            }

            return {
                data: "No se pudo eliminar la cita",
                error: true,
            };
        }
    },
};
