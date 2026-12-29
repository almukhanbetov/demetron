import { cargoTypes } from "@/data/cargo-types";
import { getCity } from "@/data/cities";
import { vehicles } from "@/data/vehicles";
import type { CargoTypeId, City, Vehicle } from "@/types";

/** Средняя извилистость дорог относительно прямой линии. */
const ROAD_FACTOR = 1.25;
/** Условный пробег для перевозки внутри одного города. */
const CITY_DISTANCE_KM = 40;
const PRICE_STEP = 1000;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

function straightDistance(a: City, b: City): number {
  const dLat = toRadians(b.lat - a.lat);
  const dLon = toRadians(b.lon - a.lon);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.lat)) *
      Math.cos(toRadians(b.lat)) *
      Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Ориентировочное расстояние по дорогам, км. */
export function estimateDistance(fromId: string, toId: string): number | null {
  const from = getCity(fromId);
  const to = getCity(toId);
  if (!from || !to) return null;
  if (from.id === to.id) return CITY_DISTANCE_KM;
  return Math.round((straightDistance(from, to) * ROAD_FACTOR) / 10) * 10;
}

export interface QuoteEstimate {
  distance: number;
  total: number;
  isMinimum: boolean;
}

/** ДЕМО-расчёт. На следующем этапе заменяется ответом backend. */
export function estimateQuote(input: {
  from: string;
  to: string;
  cargoType: CargoTypeId;
  vehicle: Vehicle;
}): QuoteEstimate | null {
  const distance = estimateDistance(input.from, input.to);
  const cargo = cargoTypes.find((type) => type.id === input.cargoType);
  if (distance === null || !cargo) return null;

  const { perKm, minimum } = input.vehicle.tariff;
  const raw = distance * perKm * cargo.factor;
  return {
    distance,
    total: Math.round(Math.max(raw, minimum) / PRICE_STEP) * PRICE_STEP,
    isMinimum: raw < minimum,
  };
}

export const fitsWeight = (vehicle: Vehicle, weight: number) =>
  weight <= vehicle.capacity;
export const fitsVolume = (vehicle: Vehicle, volume: number) =>
  volume <= vehicle.volume;

/** Самый маленький автомобиль, в который помещается груз. */
export function suggestVehicle(weight: number, volume: number): Vehicle | null {
  return (
    vehicles.find(
      (vehicle) => fitsWeight(vehicle, weight) && fitsVolume(vehicle, volume),
    ) ?? null
  );
}
