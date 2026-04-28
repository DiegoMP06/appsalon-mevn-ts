<script setup lang="ts">
import AuthAPI from '@/api/AuthAPI';
import type { LoginForm } from '@/types';
import { FormKit } from '@formkit/vue';
import { useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

const router = useRouter();

const handleSubmit = async (formData: LoginForm) => {
    const { data, error } = await AuthAPI.login(formData);

    if (error) {
        toast.error(data);
    } else {
        localStorage.setItem('AUTH_TOKEN', data);
        router.push({ name: 'my-appointments' });
    }
}
</script>

<template>
    <h1 class="text-extrabold text-6xl text-white text-center mt-10">
        Iniciar Sesión
    </h1>

    <p class="text-2xl text-white text-center my-5 ">
        Si tienes una cuenta, inicia Sesión en AppSalon
    </p>

    <FormKit id="login-form" type="form" submit-label="Iniciar Sesión"
        incomplete-message="No se pudo enviar, Revisa los mensajes" @submit="handleSubmit">
        <FormKit type="email" label="Email: " name="email" placeholder="Tu Email de Registro"
            validation="required|email" :validation-messages="{
                required: 'El Email es Obligatorio',
                email: 'El Email es invalido'
            }" autocomplete="email" />

        <FormKit type="password" label="Password: " name="password" placeholder="Tu Password" validation="required"
            :validation-messages="{
                required: 'El Password es Obligatorio',
            }" autocomplete="current-password" />
    </FormKit>
</template>
