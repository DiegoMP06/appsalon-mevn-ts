<script setup lang="ts">
import AuthAPI from '@/api/AuthAPI';
import type { ForgotPasswordForm } from '@/types';
import { FormKit, reset } from '@formkit/vue';
import { toast } from 'vue-sonner';


const handleSubmit = async ({ email }: ForgotPasswordForm) => {
    const { data, error } = await AuthAPI.forgotPassword({ email });
    if (error) return toast.error(data);
    toast.success(data);
    reset('forgot-password-form');
}
</script>

<template>
    <h1 class="text-extrabold text-6xl text-white text-center mt-10">
        Olvide mi Password
    </h1>

    <p class="text-2xl text-white text-center my-5 ">
        Recupera el Acceso a tu Cuenta.
    </p>

    <FormKit id="forgot-password-form" type="form" submit-label="Enviar Instrucciones"
        incomplete-message="No se pudo enviar, Revisa los mensajes" @submit="handleSubmit">
        <FormKit type="email" label="Email: " name="email" placeholder="Tu Email de Registro"
            validation="required|email" :validation-messages="{
                required: 'El Email es Obligatorio',
                email: 'El Email es invalido'
            }" />
    </FormKit>
</template>
