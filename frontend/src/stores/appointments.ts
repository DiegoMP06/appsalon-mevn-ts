import AppointmentAPI from "@/api/AppointmentAPI";
import { convertToDatePicker, convertToISO } from "@/helpers/date";
import type { Appointment, DraftAppointment, Service } from "@/types";
import { defineStore } from "pinia";
import { computed, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { toast } from "vue-sonner";
import { useUserStore } from "./user";

export const useAppointmentsStore = defineStore("appointments", () => {
    const router = useRouter();
    const userStore = useUserStore();

    const appointmentId = ref("");
    const services = ref<Service[]>([]);
    const date = ref("");
    const hours = ref<string[]>([]);
    const time = ref("");

    const appointmentsByDate = ref<Pick<Appointment, "_id" | "time">[]>([]);

    const START_HOUR = 10;
    const END_HOUR = 19;

    onMounted(() => {
        for (let hour = START_HOUR; hour <= END_HOUR; hour++)
            hours.value = [...hours.value, `${hour}:00`];
    });

    watch(date, async (date) => {
        if (!date) return;

        const { data, error } = await AppointmentAPI.getByDate(date);
        if (error || typeof data == "string") return;

        if (appointmentId.value) {
            appointmentsByDate.value = data.filter(
                (appointment) => appointment._id !== appointmentId.value,
            );
            time.value =
                data.find((appointment) => appointment._id === appointmentId.value)?.time || "";
        } else {
            appointmentsByDate.value = data;
            time.value = "";
        }
    });

    function onServiceSelected(service: Service) {
        if (services.value.some((selectedService) => selectedService._id === service._id)) {
            services.value = services.value.filter(
                (selectedService) => selectedService._id !== service._id,
            );
            return;
        }

        if (services.value.length === 2) return alert("Máximo 2 servicios por cita".toUpperCase());

        services.value = [...services.value, service];
    }

    async function saveAppointment() {
        const appointment: DraftAppointment = {
            services: services.value.map((service) => service._id),
            date: convertToISO(date.value),
            time: time.value,
            amount: totalAmount.value,
        };

        try {
            if (appointmentId.value) {
                const { data, error } = await AppointmentAPI.update(
                    appointmentId.value,
                    appointment,
                );
                if (error) return toast.error(data);
                toast.success(data);
            } else {
                const { data, error } = await AppointmentAPI.create(appointment);
                if (error) return toast.error(data);
                toast.success(data);
            }

            router.push({ name: "my-appointments" });
            clearAppointmentData();
            userStore.getUserAppointments();
        } catch {
            toast.error("Ocurrió un error al crear la cita".toUpperCase());
        }
    }

    async function cancelAppointment(id: Appointment["_id"]) {
        if (!confirm("¿Estas seguro de cancelar la Cita?")) return;
        const { data, error } = await AppointmentAPI.delete(id);
        if (error) return toast.error(data);
        toast.success(data);
        userStore.userAppointments = userStore.userAppointments.filter(
            (appointment) => appointment._id !== id,
        );
    }

    function clearAppointmentData() {
        services.value = [];
        date.value = "";
        time.value = "";
        appointmentId.value = "";
    }

    function setSelectedAppointment(appointment: Appointment) {
        services.value = appointment.services;
        date.value = convertToDatePicker(appointment.date);
        appointmentId.value = appointment._id;
        time.value = appointment.time;
    }

    const isServiceSelected = computed(
        () => (id: Service["_id"]) => services.value.some((service) => service._id === id),
    );

    const noServicesSelected = computed(() => services.value.length === 0);

    const totalAmount = computed(() =>
        services.value.reduce((total, service) => total + service.price, 0),
    );

    const isValidReservation = computed(
        () => services.value.length && date.value.length && time.value.length,
    );

    const isDateSelected = computed(() => (date.value ? true : false));

    const disabledTime = computed(
        () => (hour: string) =>
            appointmentsByDate.value.some((appointment) => appointment.time === hour),
    );

    return {
        services,
        date,
        hours,
        time,
        onServiceSelected,
        saveAppointment,
        setSelectedAppointment,
        clearAppointmentData,
        cancelAppointment,
        isServiceSelected,
        noServicesSelected,
        totalAmount,
        isValidReservation,
        isDateSelected,
        disabledTime,
    };
});
