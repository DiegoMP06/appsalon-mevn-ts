import AuthAPI from "@/api/AuthAPI";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/admin",
            component: () => import("@/views/admin/AdminLayout.vue"),
            meta: {
                requiresAdmin: true,
            },
            children: [
                {
                    path: "",
                    name: "admin",
                    component: () => import("@/views/admin/AppointmentsView.vue"),
                },
            ],
        },
        {
            path: "/reservaciones",
            component: () => import("@/views/appointments/AppointmentsLayout.vue"),
            meta: {
                requiresAuth: true,
            },
            children: [
                {
                    path: "",
                    name: "my-appointments",
                    component: () => import("@/views/appointments/MyAppointmentsView.vue"),
                },
                {
                    path: "crear",
                    component: () => import("@/views/appointments/NewAppointmentLayout.vue"),
                    children: [
                        {
                            path: "",
                            name: "appointments.create",
                            component: () => import("@/views/appointments/ServicesView.vue"),
                        },
                        {
                            path: "detalles",
                            name: "appointments.details",
                            component: () => import("@/views/appointments/AppointmentView.vue"),
                        },
                    ],
                },
                {
                    path: ":id/editar",
                    component: () => import("@/views/appointments/EditAppointmentLayout.vue"),
                    children: [
                        {
                            path: "",
                            name: "appointments.edit",
                            component: () => import("@/views/appointments/ServicesView.vue"),
                        },
                        {
                            path: "detalles",
                            name: "appointments.edit.details",
                            component: () => import("@/views/appointments/AppointmentView.vue"),
                        },
                    ],
                },
            ],
        },
        {
            path: "/",
            name: "auth",
            component: () => import("@/views/auth/AuthLayout.vue"),
            children: [
                {
                    path: "registro",
                    name: "register",
                    component: () => import("@/views/auth/RegisterView.vue"),
                },
                {
                    path: "confirmar-cuenta/:token",
                    name: "confirm-account",
                    component: () => import("@/views/auth/ConfirmAccountView.vue"),
                },
                {
                    path: "",
                    name: "login",
                    component: () => import("@/views/auth/LoginView.vue"),
                },
                {
                    path: "olvide-password",
                    name: "forgot-password",
                    component: () => import("@/views/auth/ForgotPasswordView.vue"),
                },
                {
                    path: "olvide-password/:token",
                    name: "reset-password",
                    component: () => import("@/views/auth/ResetPasswordView.vue"),
                },
            ],
        },
    ],
});

router.beforeEach((to) => {
    if (!to.name) return { name: "my-appointments" };
});

router.beforeEach(async (to) => {
    const requiresAuth = to.matched.some((url) => url.meta.requiresAuth);

    if (!requiresAuth) return;

    const { data, error } = await AuthAPI.user();

    if (error) return { name: "login" };

    if (typeof data !== "string" && data.admin) {
        return { name: "admin" };
    }
});

router.beforeEach(async (to) => {
    const requiresAdmin = to.matched.some((url) => url.meta.requiresAdmin);

    if (!requiresAdmin) return;

    const { error } = await AuthAPI.user();

    if (error) return { name: "my-appointments" };
});

export default router;
