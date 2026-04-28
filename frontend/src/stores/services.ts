import { ref, onMounted } from "vue";
import { defineStore } from "pinia";
import ServicesAPI from "@/api/ServicesAPI";
import type { Service } from "@/types";
import { toast } from "vue-sonner";

export const useServicesStore = defineStore("services", () => {
    const services = ref<Service[]>([]);

    onMounted(async () => {
        const { data, error } = await ServicesAPI.all();

        if (error || typeof data == "string") return toast.error(data);
        services.value = data;
    });

    return {
        services,
    };
});
