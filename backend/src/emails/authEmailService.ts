import { createTransport } from '../config/nodemailer';

type AuthEmailParams = {
    name: string;
    email: string;
    token: string;
};

export async function sendEmailVerification({
    name,
    email,
    token,
}: AuthEmailParams) {
    const transporter = createTransport(
        process.env.EMAIL_HOST || '',
        Number(process.env.EMAIL_PORT) || 2525,
        process.env.EMAIL_USER || '',
        process.env.EMAIL_PASS || '',
    );

    await transporter.sendMail({
        from: '"AppSalon" <cuentas@appsalon.com>',
        to: email,
        subject: 'AppSalon - Confirma tu Cuenta',
        text: 'AppSalon - Confirma tu Cuenta',
        html: `
        <p>
            Hola ${name}, Confirma tu cuenta en AppSalon.
        </p>

        <p>
            Tu cuenta ya casi esta lista, solo debes confirmarla en el siguiente enlace.
        </p>

        <a href="${process.env.FRONTEND_URL}/confirmar-cuenta/${token}">
            Confirmar Cuenta
        </a>

        <p>
            Si tu no creaste esta cuenta puedes ignorar este mensaje.
        </p>
        `,
    });
}

export async function sendEmailPasswordReset({
    name,
    email,
    token,
}: AuthEmailParams) {
    const transporter = createTransport(
        process.env.EMAIL_HOST || '',
        Number(process.env.EMAIL_PORT) || 2525,
        process.env.EMAIL_USER || '',
        process.env.EMAIL_PASS || '',
    );

    await transporter.sendMail({
        from: '"AppSalon" <cuentas@appsalon.com>',
        to: email,
        subject: 'AppSalon - Restablece tu password',
        text: 'AppSalon - Restablece tu password',
        html: `
        <p>
            Hola ${name}, Has solicitado restablecer tu password de tu cuenta en AppSalon.
        </p>

        <p>
            Sigue el siguiente enlace para restablecer tu password.
        </p>

        <a href="${process.env.FRONTEND_URL}/olvide-password/${token}">
            Confirmar Cuenta
        </a>

        <p>
            Si tu no solicitaste esta acción puedes ignorar este mensaje.
        </p>
        `,
    });
}
