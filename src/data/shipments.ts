import type { Shipment } from "@/types";

export const DEMO_SHIPMENT_NUMBER = "DEM-2026-001";

/** ДЕМО: вымышленный заказ для показа интерфейса. */
export const demoShipments: readonly Shipment[] = [
  {
    number: DEMO_SHIPMENT_NUMBER,
    status: "В пути",
    from: "Алматы",
    to: "Астана",
    cargo: "Генеральный груз, 12 т",
    vehicle: "Магистральная фура",
    progress: 62,
    eta: "16 января, до 14:00",
    current: {
      title: "Балхаш — Караганда",
      description:
        "Машина прошла Балхаш и движется в сторону Караганды. Следующая отметка появится после прибытия в Караганду.",
    },
    steps: [
      {
        title: "Заявка принята",
        place: "Алматы",
        date: "13 января, 10:20",
        state: "done",
      },
      {
        title: "Груз загружен",
        place: "Алматы",
        date: "14 января, 16:45",
        state: "done",
      },
      {
        title: "В пути",
        place: "Балхаш — Караганда",
        date: "15 января, 11:10",
        state: "current",
      },
      {
        title: "Прибытие в город",
        place: "Астана",
        date: "ожидается 16 января",
        state: "upcoming",
      },
      {
        title: "Груз доставлен",
        place: "Астана",
        date: "ожидается 16 января",
        state: "upcoming",
      },
    ],
    isDemo: true,
  },
];
