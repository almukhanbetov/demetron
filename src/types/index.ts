export interface City {
  id: string;
  name: string;
  lat: number;
  lon: number;
  /** Координаты на схеме Казахстана */
  x: number;
  y: number;
  primary: boolean;
}

export type VehicleId = "van" | "medium" | "semi";

export interface Vehicle {
  id: VehicleId;
  name: string;
  shortName: string;
  description: string;
  bodyType: string;
  /** Тонны */
  capacity: number;
  /** Кубические метры */
  volume: number;
  /** Внутренние габариты кузова, метры */
  body: { length: number; width: number; height: number };
  tariff: VehicleTariff;
}

export interface VehicleTariff {
  /** Тенге за километр */
  perKm: number;
  /** Минимальная стоимость выезда, тенге */
  minimum: number;
}

export type CargoTypeId =
  "general" | "food" | "construction" | "equipment" | "fragile";

export interface CargoType {
  id: CargoTypeId;
  name: string;
  /** Демонстрационный коэффициент к стоимости */
  factor: number;
}

export type ServiceSlug =
  | "intercity"
  | "international"
  | "city"
  | "groupage"
  | "dedicated"
  | "oversized";

export interface Service {
  slug: ServiceSlug;
  title: string;
  summary: string;
  description: string;
  suitableFor: string[];
  requestDetails: string[];
  image?: { src: string; alt: string };
}

export type ShipmentStepState = "done" | "current" | "upcoming";

export interface ShipmentStep {
  title: string;
  place: string;
  /** Готовая к показу дата; у будущих этапов — ожидаемая */
  date: string;
  state: ShipmentStepState;
}

export interface Shipment {
  number: string;
  status: string;
  from: string;
  to: string;
  cargo: string;
  vehicle: string;
  /** Доля пройденного маршрута, 0–100 */
  progress: number;
  eta: string;
  current: { title: string; description: string };
  steps: ShipmentStep[];
  isDemo: boolean;
}
