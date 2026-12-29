import type { Vehicle, VehicleId } from "@/types";

/** ДЕМО: характеристики и тарифы условные, заменить данными реального автопарка. */
export const vehicles: readonly Vehicle[] = [
  {
    id: "van",
    name: "Малотоннажный автомобиль",
    shortName: "Малотоннажный",
    description:
      "Для небольших партий, доставки по городу и адресов с ограниченным подъездом.",
    bodyType: "Цельнометаллический фургон",
    capacity: 1.5,
    volume: 10,
    body: { length: 3.2, width: 1.75, height: 1.8 },
    tariff: { perKm: 190, minimum: 25_000 },
  },
  {
    id: "medium",
    name: "Среднетоннажный грузовик",
    shortName: "Среднетоннажный",
    description:
      "Для поставок в магазины и на склады, переездов и регулярных рейсов между городами.",
    bodyType: "Изотермический фургон",
    capacity: 5,
    volume: 36,
    body: { length: 6.2, width: 2.45, height: 2.4 },
    tariff: { perKm: 310, minimum: 45_000 },
  },
  {
    id: "semi",
    name: "Магистральная фура",
    shortName: "Магистральная фура",
    description:
      "Для полных загрузок и дальних маршрутов: паллетированные, тарные и объёмные грузы.",
    bodyType: "Тентованный полуприцеп",
    capacity: 20,
    volume: 90,
    body: { length: 13.6, width: 2.45, height: 2.7 },
    tariff: { perKm: 480, minimum: 110_000 },
  },
];

export const vehicleIds = [
  "van",
  "medium",
  "semi",
] as const satisfies readonly VehicleId[];

export function getVehicle(id: VehicleId): Vehicle {
  const vehicle = vehicles.find((item) => item.id === id);
  if (!vehicle) throw new Error(`Неизвестный автомобиль: ${id}`);
  return vehicle;
}
