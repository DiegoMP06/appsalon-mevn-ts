import { z } from "zod";

export const UserSchema = z.object({
    _id: z.string(),
    name: z.string(),
    email: z.email(),
    verified: z.boolean(),
    admin: z.boolean(),
});

export const LoginResponse = z.object({
    token: z.jwt(),
});

export const ServiceSchema = z.object({
    _id: z.string(),
    name: z.string(),
    price: z.number(),
});

export const ServicesSchema = z.array(ServiceSchema);

export const AppointmentSchema = z.object({
    _id: z.string(),
    user: UserSchema.pick({ name: true, email: true }),
    services: z.array(ServiceSchema),
    date: z.string(),
    time: z.string(),
    amount: z.number(),
});

export const TimeAppointmentsSchema = z.array(AppointmentSchema.pick({ time: true, _id: true }));

export const UserAppointmentsSchema = z.array(
    AppointmentSchema.extend({ user: UserSchema.pick({ name: true, email: true }) }),
);
