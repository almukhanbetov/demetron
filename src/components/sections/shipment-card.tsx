import { CheckIcon, TruckIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Shipment } from "@/types";

const stateLabel = {
  done: "выполнено",
  current: "текущий этап",
  upcoming: "впереди",
} as const;

export function ShipmentCard({ shipment }: { shipment: Shipment }) {
  return (
    <article className="overflow-hidden rounded-xl bg-steel text-white">
      <div className="p-5 sm:p-8 xl:p-11">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h3 className="type-tile">
            {shipment.from} — {shipment.to}
          </h3>
          <p className="text-mute-dark">
            {shipment.isDemo && "Демо-заказ "}
            <span className="font-semibold text-white">{shipment.number}</span>
          </p>
        </div>

        <div
          role="img"
          aria-label={`Пройдено ${shipment.progress}% маршрута`}
          className="relative mt-14 mb-3 h-1.5 rounded-full bg-white/15"
        >
          <div
            className="h-full rounded-full bg-signal"
            style={{ width: `${shipment.progress}%` }}
          />
          <span
            className="absolute bottom-3 grid h-9 w-12 -translate-x-1/2 place-items-center rounded-md bg-signal text-graphite"
            style={{ left: `${shipment.progress}%` }}
          >
            <TruckIcon aria-hidden className="size-6" />
          </span>
        </div>
        <div className="flex justify-between text-mute-dark">
          <span>{shipment.from}</span>
          <span>{shipment.to}</span>
        </div>

        <div className="mt-8 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="text-2xl font-semibold">
              {shipment.status}: {shipment.current.title}
            </p>
            <p className="mt-2 max-w-[38rem] text-mute-dark">
              {shipment.current.description}
            </p>
          </div>
          <dl className="grid grid-cols-[auto_1fr] content-start gap-x-6 gap-y-2">
            <dt className="text-mute-dark">Доставка</dt>
            <dd className="font-semibold">{shipment.eta}</dd>
            <dt className="text-mute-dark">Груз</dt>
            <dd>{shipment.cargo}</dd>
            <dt className="text-mute-dark">Автомобиль</dt>
            <dd>{shipment.vehicle}</dd>
          </dl>
        </div>
      </div>

      <ol className="grid border-t border-line-dark px-5 py-6 sm:px-8 md:grid-cols-5 md:gap-5 xl:px-11 xl:py-8">
        {shipment.steps.map((step, index) => (
          <li
            key={step.title}
            aria-current={step.state === "current" ? "step" : undefined}
            className="relative flex gap-4 pb-6 last:pb-0 md:block md:pb-0"
          >
            {index < shipment.steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "absolute top-7 bottom-0 left-[0.8125rem] w-0.5 md:top-3.25 md:-right-5 md:bottom-auto md:left-7 md:h-0.5 md:w-auto",
                  step.state === "done" ? "bg-signal" : "bg-white/20",
                )}
              />
            )}
            <span
              className={cn(
                "relative grid size-7 shrink-0 place-items-center rounded-full border-2",
                step.state === "done" &&
                  "border-signal bg-signal text-graphite",
                step.state === "current" && "border-signal bg-steel",
                step.state === "upcoming" && "border-white/30 bg-steel",
              )}
            >
              {step.state === "done" && (
                <CheckIcon aria-hidden className="size-4" strokeWidth={3} />
              )}
              {step.state === "current" && (
                <span className="size-2.5 rounded-full bg-signal" />
              )}
            </span>
            <div
              className={cn(
                "md:mt-4",
                step.state === "upcoming" && "text-mute-dark",
              )}
            >
              <p className="leading-tight font-semibold">
                {step.title}
                <span className="sr-only">, {stateLabel[step.state]}</span>
              </p>
              <p className="mt-1 leading-snug text-mute-dark">
                {step.place}
                <br />
                {step.date}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
