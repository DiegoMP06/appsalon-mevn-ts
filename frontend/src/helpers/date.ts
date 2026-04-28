import dayjs from "dayjs";
import "dayjs/locale/es";
import customParseFormat from "dayjs/plugin/customParseFormat";
import localizedFormat from "dayjs/plugin/localizedFormat";

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);
dayjs.locale("es");

export const convertToISO = (date: string) => {
    return dayjs(date, "DD/MM/YYYY").toISOString();
};

export const displayDate = (date: string) => {
    return dayjs(date).format("dddd, D [de] MMMM [de] YYYY");
};

export const convertToDatePicker = (date: string) => {
    return dayjs(date).format("DD/MM/YYYY");
};
