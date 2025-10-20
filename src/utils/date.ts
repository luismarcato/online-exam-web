import { differenceInMinutes } from "date-fns";

export const parseToISO = (value: string) => {
  const [day, month, year] = value.split("/").map(Number);
  const date = new Date(year, month - 1, day);
  if (isNaN(date.getTime())) {
    throw new Error("Data inválida");
  }

  return date.toISOString();
};

export const calculateMinutes = (start: string, end: string) => {
  return differenceInMinutes(new Date(end), new Date(start));
};

export const formatDateString = (date: string) => {
  return new Date(date).toLocaleDateString();
};

