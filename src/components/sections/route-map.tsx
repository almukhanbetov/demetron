"use client";

import { motion } from "motion/react";
import { cities, type CityId } from "@/data/cities";
import { KAZAKHSTAN_PATH, MAP_VIEWBOX } from "@/data/kazakhstan-map";
import { cn } from "@/lib/utils";
import type { City } from "@/types";

function arc(from: City, to: City): string {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  // Дуга всегда выгибается вверх, независимо от направления
  const side = dx >= 0 ? 1 : -1;
  const cx = (from.x + to.x) / 2 + dy * 0.16 * side;
  const cy = (from.y + to.y) / 2 - dx * 0.16 * side;
  return `M${from.x} ${from.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`;
}

/** Подписи, которым тесно справа от точки */
const labelLeft = new Set<string>(["astana", "semey", "turkistan", "shymkent"]);

export function RouteMap({
  from,
  to,
  onSelect,
}: {
  from: City;
  to: City;
  onSelect: (id: CityId) => void;
}) {
  const { width, height } = MAP_VIEWBOX;
  const path = arc(from, to);

  return (
    <div className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden
        className="absolute inset-0 size-full"
      >
        <path
          d={KAZAKHSTAN_PATH}
          fill="#e4e5dc"
          stroke="#b7bdb6"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        {cities
          .filter(
            (city) => city.primary && city.id !== from.id && city.id !== to.id,
          )
          .map((city) => (
            <path
              key={city.id}
              d={arc(from, city)}
              fill="none"
              stroke="var(--steel)"
              strokeOpacity={0.22}
              strokeWidth={1.5}
              strokeDasharray="5 6"
            />
          ))}
        <motion.path
          key={path}
          d={path}
          fill="none"
          stroke="var(--signal)"
          strokeWidth={5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9 }}
        />
      </svg>

      {cities.map((city) => {
        const role =
          city.id === from.id ? "from" : city.id === to.id ? "to" : null;
        const left = labelLeft.has(city.id);
        return (
          <button
            key={city.id}
            type="button"
            onClick={() => onSelect(city.id)}
            aria-pressed={role !== null}
            aria-label={`${city.name}${role === "from" ? ", отправление" : role === "to" ? ", назначение" : ""}`}
            style={{
              left: `${(city.x / width) * 100}%`,
              top: `${(city.y / height) * 100}%`,
            }}
            className={cn(
              "group absolute grid size-6 -translate-1/2 place-items-center rounded-full md:size-8",
              !city.primary && !role && "max-md:hidden",
              role && "z-10",
            )}
          >
            <span
              className={cn(
                "rounded-full transition-transform duration-200 group-hover:scale-150",
                role
                  ? "size-3.5 border-[3px] border-graphite bg-signal md:size-4"
                  : city.primary
                    ? "size-2.5 bg-steel"
                    : "size-1.5 bg-steel/60",
              )}
            />
            <span
              className={cn(
                "pointer-events-none absolute top-1/2 -translate-y-1/2 text-[0.8125rem] leading-none whitespace-nowrap md:text-[0.9375rem]",
                city.id === "oskemen"
                  ? "top-full left-1/2 -translate-x-1/2 translate-y-0"
                  : left
                    ? "right-full"
                    : "left-full",
                role
                  ? "rounded-sm bg-graphite px-1.5 py-1 font-semibold text-white"
                  : city.primary
                    ? "font-semibold"
                    : "text-mute-light group-hover:text-graphite",
              )}
            >
              {city.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
