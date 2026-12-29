"use client";

import { Button } from "@/components/ui/button";
import { routes } from "@/config/site";
import { useGoTo } from "@/hooks/use-go-to";
import { useShipmentDraft } from "@/hooks/use-shipment-draft";
import type { Vehicle } from "@/types";

export function OrderVehicleButton({ vehicle }: { vehicle: Vehicle }) {
  const { updateDraft } = useShipmentDraft();
  const goTo = useGoTo();

  return (
    <div className="flex flex-wrap gap-3">
      <Button
        size="lg"
        onClick={() => {
          updateDraft({
            vehicle: vehicle.id,
            note: `Нужен автомобиль: ${vehicle.name.toLowerCase()}, до ${String(vehicle.capacity).replace(".", ",")} т`,
          });
          goTo("request", routes.request);
        }}
      >
        Заказать автомобиль
      </Button>
      <Button
        size="lg"
        variant="ghost"
        onClick={() => {
          updateDraft({ vehicle: vehicle.id });
          goTo("calculator", routes.calculator);
        }}
      >
        Рассчитать стоимость
      </Button>
    </div>
  );
}
