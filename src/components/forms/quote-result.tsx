import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { VehicleDrawing } from "@/components/ui/vehicle-drawing";
import { formatCubic, formatKm, formatTenge, formatTons } from "@/lib/format";
import {
  fitsVolume,
  fitsWeight,
  suggestVehicle,
  type QuoteEstimate,
} from "@/lib/quote";
import { cn } from "@/lib/utils";
import type { Vehicle, VehicleId } from "@/types";

function LoadGauge({
  label,
  ratio,
  value,
}: {
  label: string;
  ratio: number;
  value: string;
}) {
  const over = ratio > 1;
  return (
    <div>
      <div className="flex justify-between gap-3">
        <span className="text-mute-dark">{label}</span>
        <span className={cn("font-semibold", over && "text-signal")}>
          {value}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full origin-left rounded-full bg-signal transition-transform duration-700 ease-road"
          style={{ transform: `scaleX(${Math.min(ratio, 1)})` }}
        />
      </div>
    </div>
  );
}

export function QuoteResult({
  vehicle,
  weight,
  volume,
  estimate,
  fromName,
  toName,
  onVehicleChange,
  action,
}: {
  vehicle: Vehicle;
  weight: number | null;
  volume: number | null;
  estimate: QuoteEstimate | null;
  fromName: string;
  toName: string;
  onVehicleChange: (id: VehicleId) => void;
  action: React.ReactNode;
}) {
  const w = weight ?? 0;
  const v = volume ?? 0;
  const complete = w > 0 && v > 0;
  const fits = fitsWeight(vehicle, w) && fitsVolume(vehicle, v);
  const suggestion = fits ? null : suggestVehicle(w, v);

  return (
    <div className="flex flex-col gap-7 bg-steel p-5 text-white sm:p-8 xl:p-11">
      <VehicleDrawing
        vehicle={vehicle}
        fill={v / vehicle.volume}
        className="mx-auto max-h-44"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <LoadGauge
          label="Вес"
          ratio={w / vehicle.capacity}
          value={`${formatTons(w)} из ${formatTons(vehicle.capacity)}`}
        />
        <LoadGauge
          label="Объём"
          ratio={v / vehicle.volume}
          value={`${formatCubic(v)} из ${formatCubic(vehicle.volume)}`}
        />
      </div>

      <div
        aria-live="polite"
        className="mt-auto border-t border-line-dark pt-6"
      >
        {complete && fits && estimate ? (
          <>
            <p className="text-mute-dark">
              {fromName === toName
                ? `${fromName}, внутри города`
                : `${fromName} — ${toName}`}
              , около {formatKm(estimate.distance)}
            </p>
            <p className="mt-1 font-display text-[clamp(3rem,5.5vw,4.75rem)] leading-none font-extrabold">
              ≈ {formatTenge(estimate.total)}
            </p>
            {estimate.isMinimum && (
              <p className="mt-2 text-mute-dark">
                Применена минимальная стоимость выезда.
              </p>
            )}
          </>
        ) : complete ? (
          <>
            <p className="font-display text-3xl leading-none font-bold">
              Груз не помещается в этот автомобиль
            </p>
            {suggestion ? (
              <Button
                type="button"
                variant="outline-light"
                className="mt-4 h-auto min-h-12 py-2 whitespace-normal"
                onClick={() => onVehicleChange(suggestion.id)}
              >
                Выбрать: {suggestion.name}
              </Button>
            ) : (
              <p className="mt-3 text-mute-dark">
                Понадобится несколько машин или спецтранспорт. Опишите груз в
                заявке, подберём вариант.
              </p>
            )}
          </>
        ) : (
          <p className="text-lg text-mute-dark">
            Укажите вес и объём, чтобы увидеть стоимость.
          </p>
        )}
      </div>

      <DemoNote tone="dark">
        Демонстрационные тарифы. Точную стоимость назовёт менеджер.
      </DemoNote>
      {action}
    </div>
  );
}
