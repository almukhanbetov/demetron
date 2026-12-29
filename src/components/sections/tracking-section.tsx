"use client";

import { SearchIcon } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import { DemoNote } from "@/components/ui/demo-note";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/ui/section-heading";
import { company, contactLinks } from "@/config/company";
import { DEMO_SHIPMENT_NUMBER, demoShipments } from "@/data/shipments";
import { findShipment } from "@/lib/api/tracking";
import type { Shipment } from "@/types";
import { ShipmentCard } from "./shipment-card";

type Result =
  | { kind: "found"; shipment: Shipment }
  | { kind: "missing"; number: string }
  | { kind: "empty" };

export function TrackingSection() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState<Result>({
    kind: "found",
    shipment: demoShipments[0],
  });

  async function search(value: string) {
    if (!value.trim()) return setResult({ kind: "empty" });
    const shipment = await findShipment(value);
    setResult(
      shipment
        ? { kind: "found", shipment }
        : { kind: "missing", number: value.trim() },
    );
  }

  return (
    <section
      id="tracking"
      aria-labelledby="tracking-title"
      className="bg-white section-y"
    >
      <div className="shell space-y-10 lg:space-y-12">
        <SectionHeading
          id="tracking-title"
          title="Где сейчас ваш груз"
          lead="Введите номер заказа, чтобы увидеть статус, текущий участок пути и время доставки."
        >
          <DemoNote>
            Работает в демо-режиме, пример номера:{" "}
            <button
              type="button"
              className="font-semibold underline underline-offset-4"
              onClick={() => {
                setNumber(DEMO_SHIPMENT_NUMBER);
                void search(DEMO_SHIPMENT_NUMBER);
              }}
            >
              {DEMO_SHIPMENT_NUMBER}
            </button>
          </DemoNote>
        </SectionHeading>

        <Reveal className="space-y-6">
          <form
            role="search"
            className="flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end"
            onSubmit={(event) => {
              event.preventDefault();
              void search(number);
            }}
          >
            <div className="grow">
              <Label
                htmlFor="tracking-number"
                className="mb-2 block text-base font-semibold"
              >
                Номер заказа
              </Label>
              <Input
                id="tracking-number"
                value={number}
                onChange={(event) => setNumber(event.target.value)}
                placeholder={DEMO_SHIPMENT_NUMBER}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                aria-invalid={result.kind === "empty"}
                className="h-14 text-lg"
              />
            </div>
            <Button type="submit" size="lg" variant="dark">
              <SearchIcon aria-hidden /> Найти груз
            </Button>
          </form>

          <div aria-live="polite">
            {result.kind === "found" && (
              <ShipmentCard shipment={result.shipment} />
            )}
            {result.kind === "empty" && (
              <p className="text-lg text-destructive">Введите номер заказа.</p>
            )}
            {result.kind === "missing" && (
              <div className="rounded-xl bg-paper p-6 sm:p-8">
                <p className="type-tile">Заказ {result.number} не найден</p>
                <p className="mt-3 max-w-[40rem] text-mute-light">
                  Пока доступен только демонстрационный номер{" "}
                  {DEMO_SHIPMENT_NUMBER}. О своём грузе узнайте по телефону{" "}
                  <a
                    href={contactLinks.phone}
                    className="font-semibold whitespace-nowrap text-graphite underline underline-offset-4"
                  >
                    {company.phone.display}
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
