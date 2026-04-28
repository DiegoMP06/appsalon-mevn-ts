import AppointmentAPI from "@/api/AppointmentAPI";
import AuthAPI from "@/api/AuthAPI";
import type { Appointment, User } from "@/types";
import { defineStore } from "pinia";
import { computed } from "vue";
import { ref } from "vue";
import { onMounted } from "vue";
import { useRouter } from "vue-router";

export const useUserStore = defineStore("user", () => {
    const router = useRouter();
    const user = ref<User | null>(null);
    const userAppointments = ref<Appointment[]>([]);

    onMounted(async () => {
        const { data, error } = await AuthAPI.user();
        if (error || typeof data == "string") return;
        user.value = data;
        await getUserAppointments();
    });

    async function getUserAppointments() {
        if (!user.value) return;
        const { data, error } = await AppointmentAPI.getUserAppointments(user.value._id);
        if (error || typeof data == "string") return;
        userAppointments.value = data;
    }

    function logout() {
        localStorage.removeItem("AUTH_TOKEN");
        user.value = null;
        router.push({ name: "login" });
    }

    const getUserName = computed(() => (user.value?.name ? user.value.name : ""));
    const noAppointments = computed(() => userAppointments.value.length === 0);

    return {
        user,
        userAppointments,
        getUserAppointments,
        logout,
        getUserName,
        noAppointments,
    };
});
