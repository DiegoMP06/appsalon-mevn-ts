import api, { isApiError } from "@/lib/api";
import { LoginResponse, UserSchema } from "@/schemas";
import type { APIMessage, ForgotPasswordForm, LoginForm, ResetPasswordForm } from "@/types";

export default {
    async register(data: LoginForm) {
        try {
            const response = await api.post<APIMessage>(`/auth/register`, data);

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
                data: "No se pudo crear el usuario",
                error: true,
            };
        }
    },
    async verifyAccount(token: string) {
        try {
            const response = await api.get<APIMessage>(`/auth/verify/${token}`);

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
                data: "No se pudo confirmar la cuenta",
                error: true,
            };
        }
    },
    async login(data: LoginForm) {
        try {
            const response = await api.post(`/auth/login`, data);

            const tokenData = LoginResponse.safeParse(response);

            if (tokenData.success) {
                return {
                    data: tokenData.data.token,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al iniciar sesión",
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
                data: "No se pudo crear el usuario",
                error: true,
            };
        }
    },
    async forgotPassword(data: ForgotPasswordForm) {
        try {
            const response = await api.post<APIMessage>(`/auth/forgot-password`, data);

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
                data: "No se pudo enviar el correo",
                error: true,
            };
        }
    },
    async verifyPasswordResetToken(token: string) {
        try {
            const response = await api.get<APIMessage>(`/auth/forgot-password/${token}`);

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
                data: "No se pudo enviar el correo",
                error: true,
            };
        }
    },
    async updatePassword(token: string, data: ResetPasswordForm) {
        try {
            const response = await api.post<APIMessage>(`/auth/forgot-password/${token}`, data);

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
                data: "No se pudo restablecer la contraseña",
                error: true,
            };
        }
    },
    async user() {
        try {
            const response = await api.get(`/auth/user`);

            const userData = UserSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener el usuario",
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
                data: "No se pudo obtener el usuario",
                error: true,
            };
        }
    },
    async admin() {
        try {
            const response = await api.get(`/auth/admin`);

            const userData = UserSchema.safeParse(response);

            if (userData.success) {
                return {
                    data: userData.data,
                    error: false,
                };
            }

            return {
                data: "Ocurrió un error al obtener el usuario",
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
                data: "No se pudo obtener el usuario",
                error: true,
            };
        }
    },
};
