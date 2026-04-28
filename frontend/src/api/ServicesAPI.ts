import api, { isApiError } from "@/lib/api";
import { ServicesSchema } from "@/schemas";

export default {
    async all() {
        try {
            const response = await api.get("/services");

            const userData = ServicesSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener los servicios",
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
                data: "No se pudo obtener los servicios",
                error: true,
            };
        }
    },
};
