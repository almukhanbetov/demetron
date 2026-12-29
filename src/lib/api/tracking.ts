import { demoShipments } from "@/data/shipments";
import type { Shipment } from "@/types";

/**
 * Граница с backend: на следующем этапе тело функции заменяется запросом
 * GET /api/v1/shipments/:number, сигнатура сохраняется.
 */
export async function findShipment(number: string): Promise<Shipment | null> {
  const normalized = number.trim().toUpperCase();
  return (
    demoShipments.find((shipment) => shipment.number === normalized) ?? null
  );
}
