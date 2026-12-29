"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, MailIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { routes, site } from "@/config/site";
import { services } from "@/data/services";
import { useShipmentDraft } from "@/hooks/use-shipment-draft";
import { buildRequestLink, type RequestChannel } from "@/lib/api/requests";
import { requestSchema, type RequestFormValues } from "@/lib/schemas";
import { Field } from "./field";
import { OptionSelect } from "./option-select";

const serviceOptions = [
  { id: "consultation", name: "Нужна консультация" },
  ...services.map(({ slug, title }) => ({ id: slug as string, name: title })),
];

export function RequestForm({
  defaultService = "consultation",
}: {
  defaultService?: string;
}) {
  const { draft } = useShipmentDraft();
  const [prepared, setPrepared] = useState<{
    channel: RequestChannel;
    /** null в демо-режиме: заявка никуда не уходит */
    href: string | null;
  } | null>(null);
  const {
    control,
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RequestFormValues>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      name: "",
      phone: "",
      service: defaultService,
      message: draft.note,
      consent: false,
    },
  });

  useEffect(() => {
    if (draft.note) setValue("message", draft.note);
  }, [draft.note, setValue]);

  const send = (channel: RequestChannel) =>
    handleSubmit((values) => {
      if (site.isDemo) return setPrepared({ channel, href: null });
      const href = buildRequestLink(values, channel);
      setPrepared({ channel, href });
      if (channel === "whatsapp")
        window.open(href, "_blank", "noopener,noreferrer");
      else window.location.href = href;
    });

  return (
    <form
      id="request"
      noValidate
      onSubmit={send("whatsapp")}
      aria-label="Заявка на перевозку"
      className="grid gap-x-5 gap-y-6 rounded-xl bg-white p-5 text-graphite sm:grid-cols-2 sm:p-8 xl:p-10"
    >
      <h3 className="type-tile sm:col-span-2">Заявка на перевозку</h3>
      <Field id="request-name" label="Имя" error={errors.name?.message}>
        {(field) => (
          <Input {...field} {...register("name")} autoComplete="name" />
        )}
      </Field>
      <Field id="request-phone" label="Телефон" error={errors.phone?.message}>
        {(field) => (
          <Input
            {...field}
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            placeholder="+7 700 000-00-00"
          />
        )}
      </Field>
      <Field id="request-service" label="Услуга" className="sm:col-span-2">
        {(field) => (
          <Controller
            control={control}
            name="service"
            render={({ field: { value, onChange } }) => (
              <OptionSelect
                {...field}
                value={value}
                onChange={onChange}
                options={serviceOptions}
              />
            )}
          />
        )}
      </Field>
      <Field
        id="request-message"
        label="Что и куда везём"
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        {(field) => (
          <Textarea
            {...field}
            {...register("message")}
            rows={5}
            placeholder="Маршрут, вес, объём, желаемая дата"
          />
        )}
      </Field>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register("consent")}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={
              errors.consent ? "request-consent-error" : undefined
            }
            className="mt-0.5 size-5 shrink-0 accent-signal"
          />
          <span>
            Согласен на обработку данных по{" "}
            <Link
              href={routes.privacy}
              className="font-semibold underline underline-offset-4"
            >
              политике конфиденциальности
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p
            id="request-consent-error"
            className="mt-1.5 text-[0.9375rem] text-destructive"
          >
            {errors.consent.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" size="lg" className="max-sm:w-full">
          <MessageCircleIcon aria-hidden /> Отправить в WhatsApp
        </Button>
        <Button
          type="button"
          size="lg"
          variant="outline"
          className="max-sm:w-full"
          onClick={send("email")}
        >
          <MailIcon aria-hidden /> Отправить на почту
        </Button>
      </div>

      <div aria-live="polite" className="sm:col-span-2">
        {prepared && !prepared.href ? (
          <p className="flex items-start gap-2.5">
            <CheckIcon
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-signal-ink"
            />
            <span>
              Форма заполнена верно, но заявка не отправлена: это
              демонстрационный прототип. В рабочей версии откроется{" "}
              {prepared.channel === "whatsapp"
                ? "WhatsApp"
                : "почтовая программа"}{" "}
              с готовым текстом.
            </span>
          </p>
        ) : prepared?.href ? (
          <p className="flex items-start gap-2.5">
            <CheckIcon
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-signal-ink"
            />
            <span>
              Текст заявки готов. Осталось отправить его в{" "}
              {prepared.channel === "whatsapp"
                ? "WhatsApp"
                : "почтовой программе"}
              . Если окно не открылось,{" "}
              <a
                href={prepared.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                откройте по ссылке
              </a>
              .
            </span>
          </p>
        ) : (
          <p className="text-mute-light">
            {site.isDemo
              ? "Демо-режим: форма проверит данные, но никуда их не отправит."
              : "Откроется WhatsApp или почта с готовым текстом. Сайт не сохраняет ваши данные."}
          </p>
        )}
      </div>
    </form>
  );
}
