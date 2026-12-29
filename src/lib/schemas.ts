import { z } from "zod";
import { cargoTypeIds } from "@/data/cargo-types";
import { cityIds } from "@/data/cities";
import { getVehicle, vehicleIds } from "@/data/vehicles";
import { formatCubic, formatTons, parseDecimal, toIsoDate } from "./format";
import { fitsVolume, fitsWeight } from "./quote";

const positiveDecimal = (message: string) =>
  z.string().transform((value, ctx) => {
    const parsed = parseDecimal(value);
    if (parsed === null || parsed <= 0) {
      ctx.addIssue({ code: "custom", message });
      return z.NEVER;
    }
    return parsed;
  });

export const quoteSchema = z
  .object({
    from: z.enum(cityIds, { error: "Выберите город отправления" }),
    to: z.enum(cityIds, { error: "Выберите город назначения" }),
    cargoType: z.enum(cargoTypeIds, { error: "Выберите тип груза" }),
    weight: positiveDecimal("Укажите вес в тоннах, например 1,5"),
    volume: positiveDecimal("Укажите объём в м³, например 12"),
    vehicle: z.enum(vehicleIds, { error: "Выберите автомобиль" }),
    date: z
      .string()
      .refine(
        (value) => value === "" || value >= toIsoDate(new Date()),
        "Дата уже прошла",
      ),
  })
  .superRefine((data, ctx) => {
    const vehicle = getVehicle(data.vehicle);
    if (!fitsWeight(vehicle, data.weight)) {
      ctx.addIssue({
        code: "custom",
        path: ["weight"],
        message: `Больше грузоподъёмности: максимум ${formatTons(vehicle.capacity)}`,
      });
    }
    if (!fitsVolume(vehicle, data.volume)) {
      ctx.addIssue({
        code: "custom",
        path: ["volume"],
        message: `Не поместится в кузов: максимум ${formatCubic(vehicle.volume)}`,
      });
    }
  });

export type QuoteFormInput = z.input<typeof quoteSchema>;
export type QuoteFormOutput = z.output<typeof quoteSchema>;

export const requestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Укажите, как к вам обращаться")
    .max(80, "Слишком длинное имя"),
  phone: z.string().refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15;
  }, "Укажите номер полностью, например +7 700 000-00-00"),
  service: z.string(),
  message: z.string().trim().max(1000, "Не больше 1000 символов"),
  consent: z.boolean().refine(Boolean, "Нужно согласие на обработку данных"),
});

export type RequestFormValues = z.infer<typeof requestSchema>;
