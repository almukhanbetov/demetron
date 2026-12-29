"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { CityId } from "@/data/cities";
import type { VehicleId } from "@/types";

interface ShipmentDraft {
  from: CityId;
  to: CityId;
  vehicle: VehicleId;
  /** Текст, который подставляется в форму заявки */
  note: string;
}

interface ShipmentDraftContext {
  draft: ShipmentDraft;
  updateDraft: (patch: Partial<ShipmentDraft>) => void;
}

const Context = createContext<ShipmentDraftContext | null>(null);

/** Черновик перевозки, общий для карты, автопарка, калькулятора и формы заявки. */
export function ShipmentDraftProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [draft, setDraft] = useState<ShipmentDraft>({
    from: "almaty",
    to: "astana",
    vehicle: "semi",
    note: "",
  });
  const updateDraft = useCallback(
    (patch: Partial<ShipmentDraft>) =>
      setDraft((current) => ({ ...current, ...patch })),
    [],
  );
  const value = useMemo(() => ({ draft, updateDraft }), [draft, updateDraft]);
  return <Context value={value}>{children}</Context>;
}

export function useShipmentDraft(): ShipmentDraftContext {
  const context = useContext(Context);
  if (!context) throw new Error("useShipmentDraft нужен ShipmentDraftProvider");
  return context;
}
