"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeftRightIcon, ArrowRightIcon } from "lucide-react";
import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { routes } from "@/config/site";
import { cargoTypes } from "@/data/cargo-types";
import { cities, getCity } from "@/data/cities";
import { getVehicle, vehicles } from "@/data/vehicles";
import { useGoTo } from "@/hooks/use-go-to";
import { useShipmentDraft } from "@/hooks/use-shipment-draft";
import { useToday } from "@/hooks/use-today";
import {
  formatCubic,
  formatIsoDate,
  formatTenge,
  formatTons,
  parseDecimal,
} from "@/lib/format";
import { estimateQuote } from "@/lib/quote";
import {
  quoteSchema,
  type QuoteFormInput,
  type QuoteFormOutput,
} from "@/lib/schemas";
import { Field } from "./field";
import { OptionSelect } from "./option-select";
import { QuoteResult } from "./quote-result";

export function QuoteCalculator() {
  const { draft, updateDraft } = useShipmentDraft();
  const goTo = useGoTo();
  const today = useToday();
  const {
    control,
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<QuoteFormInput, unknown, QuoteFormOutput>({
    resolver: zodResolver(quoteSchema),
    mode: "onChange",
    defaultValues: {
      from: draft.from,
      to: draft.to,
      vehicle: draft.vehicle,
      cargoType: "general",
      weight: "10",
      volume: "45",
      date: "",
    },
  });
  const values = useWatch({ control }) as QuoteFormInput;

  // Маршрут или автомобиль могли выбрать вне калькулятора: на карте или в автопарке
  useEffect(() => {
    setValue("from", draft.from);
    setValue("to", draft.to);
    setValue("vehicle", draft.vehicle);
    void trigger(["weight", "volume"]);
  }, [draft.from, draft.to, draft.vehicle, setValue, trigger]);

  const vehicle = getVehicle(values.vehicle);
  const weight = parseDecimal(values.weight);
  const volume = parseDecimal(values.volume);
  const estimate = estimateQuote({ ...values, vehicle });

  const submit = handleSubmit((data) => {
    const cargo = cargoTypes.find((type) => type.id === data.cargoType);
    const quote = estimateQuote({ ...data, vehicle: getVehicle(data.vehicle) });
    updateDraft({
      note: [
        `Маршрут: ${getCity(data.from)?.name} — ${getCity(data.to)?.name}`,
        `Груз: ${cargo?.name}, ${formatTons(data.weight)}, ${formatCubic(data.volume)}`,
        `Автомобиль: ${getVehicle(data.vehicle).name}`,
        data.date && `Дата: ${formatIsoDate(data.date)}`,
        quote && `Демо-расчёт на сайте: ${formatTenge(quote.total)}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
    goTo("request", routes.request);
  });

  return (
    <form
      noValidate
      onSubmit={submit}
      aria-label="Калькулятор стоимости перевозки"
      className="grid grid-cols-1 overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-40px_rgb(16_26_32/0.45)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
    >
      <div className="grid grid-cols-1 content-start gap-x-5 gap-y-6 p-5 sm:grid-cols-2 sm:p-8 lg:content-between xl:p-11">
        <div className="grid grid-cols-1 items-end gap-x-3 gap-y-6 sm:col-span-2 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <Field id="quote-from" label="Откуда" error={errors.from?.message}>
            {(field) => (
              <OptionSelect
                {...field}
                value={values.from}
                onChange={(from) => updateDraft({ from })}
                options={cities}
              />
            )}
          </Field>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Поменять города местами"
            className="size-12 justify-self-center max-sm:-my-3 max-sm:rotate-90"
            onClick={() => updateDraft({ from: values.to, to: values.from })}
          >
            <ArrowLeftRightIcon />
          </Button>
          <Field id="quote-to" label="Куда" error={errors.to?.message}>
            {(field) => (
              <OptionSelect
                {...field}
                value={values.to}
                onChange={(to) => updateDraft({ to })}
                options={cities}
              />
            )}
          </Field>
        </div>

        <Field
          id="quote-weight"
          label="Вес, тонн"
          error={errors.weight?.message}
        >
          {(field) => (
            <Input
              {...field}
              {...register("weight")}
              inputMode="decimal"
              autoComplete="off"
            />
          )}
        </Field>
        <Field
          id="quote-volume"
          label="Объём, м³"
          error={errors.volume?.message}
        >
          {(field) => (
            <Input
              {...field}
              {...register("volume")}
              inputMode="decimal"
              autoComplete="off"
            />
          )}
        </Field>

        <Field
          id="quote-cargo"
          label="Тип груза"
          error={errors.cargoType?.message}
        >
          {(field) => (
            <Controller
              control={control}
              name="cargoType"
              render={({ field: { value, onChange } }) => (
                <OptionSelect
                  {...field}
                  value={value}
                  onChange={onChange}
                  options={cargoTypes}
                />
              )}
            />
          )}
        </Field>
        <Field
          id="quote-vehicle"
          label="Автомобиль"
          error={errors.vehicle?.message}
        >
          {(field) => (
            <OptionSelect
              {...field}
              value={values.vehicle}
              onChange={(next) => updateDraft({ vehicle: next })}
              options={vehicles}
            />
          )}
        </Field>

        <Field
          id="quote-date"
          label="Дата перевозки (необязательно)"
          error={errors.date?.message}
          className="sm:col-span-2"
        >
          {(field) => (
            <Input {...field} {...register("date")} type="date" min={today} />
          )}
        </Field>
      </div>

      <QuoteResult
        vehicle={vehicle}
        weight={weight}
        volume={volume}
        estimate={estimate}
        fromName={getCity(values.from)?.name ?? ""}
        toName={getCity(values.to)?.name ?? ""}
        onVehicleChange={(next) => updateDraft({ vehicle: next })}
        action={
          <Button type="submit" size="lg" className="w-full">
            Оставить заявку с этим расчётом <ArrowRightIcon aria-hidden />
          </Button>
        }
      />
    </form>
  );
}
