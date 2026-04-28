import { createTransport } from '../config/nodemailer';

type AppointmentsEmailParams = {
    date: string;
    time: string;
};

export async function sendEmailNewAppointment({ date, time }: AppointmentsEmailParams) {
    const transporter = createTransport(
        process.env.EMAIL_HOST || '',
        Number(process.env.EMAIL_PORT) || 2525,
        process.env.EMAIL_USER || '',
        process.env.EMAIL_PASS || '',
    );

    await transporter.sendMail({
        from: '"AppSalon" <appsalon@mevn.com>',
        to: 'admin@appsalon.com',
        subject: 'AppSalon - Nueva Cita',
        text: 'AppSalon - Nueva Cita',
        html: `
        <p>
            Hola Admin AppSalon Tienes una nueva Cita:
        </p>

        <p>
            Hay una nueva Cita agendada para el dia ${date} a las ${time} Horas.
        </p>
        `,
    });
}

export async function sendEmailUpdateAppointment({ date, time }: AppointmentsEmailParams) {
    const transporter = createTransport(
        process.env.EMAIL_HOST || '',
        Number(process.env.EMAIL_PORT) || 2525,
        process.env.EMAIL_USER || '',
        process.env.EMAIL_PASS || '',
    );

    await transporter.sendMail({
        from: '"AppSalon" <appsalon@mevn.com>',
        to: 'admin@appsalon.com',
        subject: 'AppSalon - Cita Actualizada',
        text: 'AppSalon - Cita Actualizada',
        html: `
        <p>
            Hola Admin AppSalon Un Usuario ha actualizado su Cita:
        </p>

        <p>
            La Cita sera agendada para el dia ${date} a las ${time} Horas.
        </p>
        `,
    });
}

export async function sendEmailCancelAppointment({ date, time }: AppointmentsEmailParams) {
    const transporter = createTransport(
        process.env.EMAIL_HOST || '',
        Number(process.env.EMAIL_PORT) || 2525,
        process.env.EMAIL_USER || '',
        process.env.EMAIL_PASS || '',
    );

    await transporter.sendMail({
        from: '"AppSalon" <appsalon@mevn.com>',
        to: 'admin@appsalon.com',
        subject: 'AppSalon - Cita Cancelada',
        text: 'AppSalon - Cita Cancelada',
        html: `
        <p>
            Hola Admin AppSalon Un Usuario ha cancelado su Cita:
        </p>

        <p>
            La Cita estaba agendada para el dia ${date} a las ${time} Horas.
        </p>
        `,
    });
}
