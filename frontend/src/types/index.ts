import type { AppointmentSchema, ServiceSchema, UserSchema } from "@/schemas";
import type z from "zod";

export type User = z.infer<typeof UserSchema>;

export type Auth = {
    name: string;
    email: string;
    password: string;
    password_confirm: string;
};

export type LoginForm = Pick<Auth, "email" | "password">;

export type RegisterForm = Pick<Auth, "name" | "email" | "password" | "password_confirm">;

export type ForgotPasswordForm = Pick<Auth, "email">;

export type ResetPasswordForm = Pick<Auth, "password" | "password_confirm">;

export type APIMessage = {
    message: string;
    type: "success" | "error";
};

export type Appointment = z.infer<typeof AppointmentSchema>;
export type Service = z.infer<typeof ServiceSchema>;

export type DraftAppointment = Pick<Appointment, "date" | "time" | "amount"> & {
    services: Service["_id"][];
};
