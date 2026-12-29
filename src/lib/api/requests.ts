import { emailLink, whatsappLink } from "@/config/company";
import { getService } from "@/data/services";
import type { RequestFormValues } from "../schemas";

export type RequestChannel = "whatsapp" | "email";

function requestText({
  name,
  phone,
  service,
  message,
}: RequestFormValues): string {
  return [
    "Заявка с сайта DeMetron.kz",
    `Имя: ${name}`,
    `Телефон: ${phone}`,
    `Услуга: ${getService(service)?.title ?? "нужна консультация"}`,
    message && `Комментарий: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Граница с backend. Пока сервера нет, заявка уходит через мессенджер или почту
 * самого клиента; на следующем этапе здесь появится POST /api/v1/requests.
 */
export function buildRequestLink(
  values: RequestFormValues,
  channel: RequestChannel,
): string {
  const text = requestText(values);
  return channel === "whatsapp"
    ? whatsappLink(text)
    : emailLink("Заявка на перевозку", text);
}
