import { formatCubic, formatNumber, formatTons } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/types";

export function VehicleSpecs({
  vehicle,
  className,
}: {
  vehicle: Vehicle;
  className?: string;
}) {
  const { length, width, height } = vehicle.body;
  const specs = [
    { label: "Грузоподъёмность", value: `до ${formatTons(vehicle.capacity)}` },
    { label: "Объём кузова", value: formatCubic(vehicle.volume) },
    {
      label: "Габариты кузова, Д × Ш × В",
      value: `${[length, width, height].map(formatNumber).join(" × ")} м`,
    },
    { label: "Тип кузова", value: vehicle.bodyType },
  ];

  return (
    <dl className={cn("grid gap-x-8 gap-y-6 sm:grid-cols-2", className)}>
      {specs.map((spec) => (
        <div key={spec.label} className="border-t border-current/20 pt-3">
          <dt className="opacity-70">{spec.label}</dt>
          <dd className="mt-1 text-xl leading-tight font-semibold">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
