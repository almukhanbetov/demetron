"use client";

import { ArrowRightIcon } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Field } from "@/components/forms/field";
import { OptionSelect } from "@/components/forms/option-select";
import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/site";
import { cities, getCity, type CityId } from "@/data/cities";
import { useGoTo } from "@/hooks/use-go-to";
import { useShipmentDraft } from "@/hooks/use-shipment-draft";
import { formatKm } from "@/lib/format";
import { estimateDistance } from "@/lib/quote";
import { cn } from "@/lib/utils";
import { RouteMap } from "./route-map";

const primaryCities = cities.filter((city) => city.primary);

export function GeographySection() {
  const { draft, updateDraft } = useShipmentDraft();
  const goTo = useGoTo();
  const [nextPoint, setNextPoint] = useState<"from" | "to">("to");

  const from = getCity(draft.from) ?? cities[0];
  const to = getCity(draft.to) ?? cities[1];
  const distance = estimateDistance(from.id, to.id);

  function selectOnMap(id: CityId) {
    if (nextPoint === "from") {
      updateDraft(
        id === draft.to ? { from: id, to: draft.from } : { from: id },
      );
      setNextPoint("to");
    } else {
      if (id === draft.from) return;
      updateDraft({ to: id });
      setNextPoint("from");
    }
  }

  return (
    <section aria-labelledby="geography-title" className="section-y">
      <div className="shell space-y-10 lg:space-y-12">
        <SectionHeading
          id="geography-title"
          title="Выберите маршрут на карте"
          lead="Города сразу подставятся в калькулятор. Нужного нет на схеме — напишите нам, обсудим."
        >
          <DemoNote>
            Схема демонстрационная: это не перечень действующих маршрутов.
          </DemoNote>
        </SectionHeading>

        <Reveal className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,2.3fr)_minmax(18rem,1fr)]">
          <div>
            <RouteMap from={from} to={to} onSelect={selectOnMap} />
            <p aria-live="polite" className="mt-4 text-mute-light">
              Нажмите на город: он станет{" "}
              <strong className="font-semibold text-graphite">
                {nextPoint === "to"
                  ? "пунктом назначения"
                  : "пунктом отправления"}
              </strong>
              .
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <Field id="map-from" label="Откуда">
                {(field) => (
                  <OptionSelect
                    {...field}
                    value={draft.from}
                    onChange={(id) => updateDraft({ from: id })}
                    options={cities}
                  />
                )}
              </Field>
              <Field id="map-to" label="Куда">
                {(field) => (
                  <OptionSelect
                    {...field}
                    value={draft.to}
                    onChange={(id) => updateDraft({ to: id })}
                    options={cities}
                  />
                )}
              </Field>
            </div>

            <div>
              <p className="mb-2.5 font-semibold">Основные направления</p>
              <ul className="flex flex-wrap gap-2">
                {primaryCities
                  .filter((city) => city.id !== draft.from)
                  .map((city) => (
                    <li key={city.id}>
                      <button
                        type="button"
                        aria-pressed={city.id === draft.to}
                        onClick={() => updateDraft({ to: city.id })}
                        className={cn(
                          "h-10 rounded-md border px-3.5 transition-colors",
                          city.id === draft.to
                            ? "border-graphite bg-graphite text-white"
                            : "border-input hover:border-graphite",
                        )}
                      >
                        {city.name}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="border-t border-line-light pt-5">
              <p className="text-mute-light">Ориентировочное расстояние</p>
              <p className="font-display text-5xl leading-none font-extrabold">
                {distance === null ? "—" : `≈ ${formatKm(distance)}`}
              </p>
              <Button
                size="lg"
                className="mt-6 w-full"
                onClick={() => goTo("calculator", routes.calculator)}
              >
                Рассчитать этот маршрут <ArrowRightIcon aria-hidden />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
