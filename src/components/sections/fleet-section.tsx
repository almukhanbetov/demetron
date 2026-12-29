"use client";

import { Tabs } from "radix-ui";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { DemoNote } from "@/components/ui/demo-note";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  VehicleDrawing,
  vehicleProfiles,
} from "@/components/ui/vehicle-drawing";
import { vehicles } from "@/data/vehicles";
import type { VehicleId } from "@/types";
import { OrderVehicleButton } from "./order-vehicle-button";
import { VehicleSpecs } from "./vehicle-specs";

export function FleetSection() {
  const [selected, setSelected] = useState<VehicleId>("semi");

  return (
    <section
      aria-labelledby="fleet-title"
      className="overflow-hidden bg-graphite section-y text-white"
    >
      <div className="shell">
        <SectionHeading
          id="fleet-title"
          tone="dark"
          title="Машина под размер груза"
          lead="Три класса автомобилей. Выберите подходящий, чтобы увидеть характеристики."
        >
          <DemoNote tone="dark">
            Автомобили и характеристики демонстрационные.
          </DemoNote>
        </SectionHeading>

        <Tabs.Root
          value={selected}
          onValueChange={(value) => setSelected(value as VehicleId)}
        >
          <Reveal className="mt-12 lg:mt-20">
            <Tabs.List
              aria-label="Классы автомобилей"
              className="flex flex-col gap-2 border-white/40 md:flex-row md:items-end md:gap-[3%] md:border-b"
            >
              {vehicles.map((vehicle) => (
                <Tabs.Trigger
                  key={vehicle.id}
                  value={vehicle.id}
                  style={
                    {
                      "--len": vehicleProfiles[vehicle.id].length,
                    } as React.CSSProperties
                  }
                  className="group flex min-w-0 flex-col text-left max-md:rounded-md max-md:border max-md:border-line-dark max-md:px-4 max-md:py-3 max-md:data-[state=active]:border-signal md:flex-[var(--len)_1_0%]"
                >
                  <span className="font-display text-2xl leading-none font-bold text-white/70 transition-colors group-hover:text-white group-data-[state=active]:text-signal md:mb-4 lg:text-3xl">
                    {vehicle.shortName}
                  </span>
                  <VehicleDrawing
                    vehicle={vehicle}
                    fill={selected === vehicle.id ? 1 : 0}
                    className="hidden opacity-55 transition-opacity duration-300 group-hover:opacity-90 group-data-[state=active]:opacity-100 md:block"
                  />
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Reveal>

          {vehicles.map((vehicle) => (
            <Tabs.Content
              key={vehicle.id}
              value={vehicle.id}
              className="mt-8 grid gap-x-16 gap-y-8 data-[state=active]:animate-in data-[state=active]:duration-500 data-[state=active]:fade-in-0 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
            >
              <VehicleDrawing
                vehicle={vehicle}
                fill={1}
                className="md:hidden"
              />
              <div className="flex flex-col items-start justify-between gap-8">
                <div>
                  <h3 className="type-tile">{vehicle.name}</h3>
                  <p className="mt-3 max-w-[32rem] text-lg text-mute-dark">
                    {vehicle.description}
                  </p>
                </div>
                <OrderVehicleButton vehicle={vehicle} />
              </div>
              <VehicleSpecs vehicle={vehicle} />
            </Tabs.Content>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
