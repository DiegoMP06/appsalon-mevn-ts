<script setup lang="ts">
import AuthAPI from '@/api/AuthAPI';
import { onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

const route = useRoute();
const router = useRouter();
const { token } = route.params;

const loading = ref(false);

onMounted(async () => {
    loading.value = true
    const { data, error } = await AuthAPI.verifyAccount(token as string);
    if (error) {
        toast.error(data);
    } else {
        setTimeout(() =>
            router.push({ name: 'login' }), 5000);
        toast.success(data);
    }

    loading.value = false
});

</script>

<template>
    <h1 class="text-extrabold text-6xl text-white text-center mt-10">
        Verificar Cuenta
    </h1>
</template>
