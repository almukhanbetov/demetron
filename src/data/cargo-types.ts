import type { CargoType, CargoTypeId } from "@/types";

/** ДЕМО: коэффициенты условные. */
export const cargoTypes: readonly CargoType[] = [
  { id: "general", name: "Генеральный груз", factor: 1 },
  { id: "food", name: "Продукты питания", factor: 1.08 },
  { id: "construction", name: "Стройматериалы", factor: 1.05 },
  { id: "equipment", name: "Оборудование", factor: 1.1 },
  { id: "fragile", name: "Хрупкий груз", factor: 1.15 },
];

export const cargoTypeIds = [
  "general",
  "food",
  "construction",
  "equipment",
  "fragile",
] as const satisfies readonly CargoTypeId[];
