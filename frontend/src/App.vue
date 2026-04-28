<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Toaster } from 'vue-sonner'
</script>

<template>
    <div class="md:flex h-screen">
        <div class="h-64 md:h-auto bg-cover bg-center md:w-1/3 bg-[url(/img/1.jpg)]"></div>

        <div class="md:w-2/3 px-10 py-5 min-h-full overflow-y-auto">
            <RouterView />
        </div>
    </div>

    <Toaster position="top-right" richColors closeButton />
</template>
