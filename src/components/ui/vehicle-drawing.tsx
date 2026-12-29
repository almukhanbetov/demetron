import { formatNumber } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Vehicle, VehicleId } from "@/types";

/**
 * Боковой вид автомобилей. Единица SVG — сантиметр, поэтому все чертежи
 * можно ставить рядом в одном масштабе.
 */
const GROUND = 440;

interface Profile {
  length: number;
  /** Грузовое отделение: x, высота пола и размеры */
  cargo: { x: number; floor: number; length: number; height: number };
  wheels: { x: number; r: number }[];
}

export const vehicleProfiles: Record<VehicleId, Profile> = {
  van: {
    length: 620,
    cargo: { x: 262, floor: 68, length: 320, height: 180 },
    wheels: [
      { x: 122, r: 36 },
      { x: 478, r: 36 },
    ],
  },
  medium: {
    length: 890,
    cargo: { x: 244, floor: 108, length: 620, height: 240 },
    wheels: [
      { x: 132, r: 46 },
      { x: 690, r: 46 },
    ],
  },
  semi: {
    length: 1680,
    cargo: { x: 292, floor: 122, length: 1360, height: 270 },
    wheels: [
      { x: 142, r: 51 },
      { x: 500, r: 51 },
      { x: 1230, r: 51 },
      { x: 1362, r: 51 },
      { x: 1494, r: 51 },
    ],
  },
};

const y = (height: number) => GROUND - height;

function Cab({ id }: { id: VehicleId }) {
  if (id === "van") {
    return (
      <>
        <path
          d={`M22 ${y(52)}V${y(108)}Q24 ${y(126)} 44 ${y(132)}L120 ${y(150)} 178 ${y(238)}Q190 ${y(258)} 222 ${y(262)}H588Q604 ${y(262)} 604 ${y(244)}V${y(52)}Z`}
        />
        <path
          className="vd-glass"
          d={`M134 ${y(152)}L184 ${y(230)}Q190 ${y(238)} 204 ${y(238)}H244V${y(152)}Z`}
        />
        <path
          className="vd-line"
          d={`M252 ${y(256)}V${y(60)}M146 ${y(146)}V${y(82)}M226 ${y(134)}h16`}
        />
        <path className="vd-lamp" d={`M24 ${y(110)}h26l-6 -14H23z`} />
      </>
    );
  }
  const semi = id === "semi";
  const right = semi ? 268 : 226;
  const top = semi ? 356 : 262;
  const windowTop = semi ? 268 : 236;
  const windowBottom = semi ? 186 : 160;
  return (
    <>
      {semi && <path d={`M250 ${y(108)}H640V${y(84)}H250Z`} />}
      {!semi && <path d={`M210 ${y(104)}H868V${y(84)}H210Z`} />}
      <path
        d={`M34 ${y(46)}V${y(windowBottom - 6)}L58 ${y(windowTop + 10)}Q${semi ? 84 : 70} ${y(top)} ${semi ? 150 : 112} ${y(top)}H${right}V${y(74)}H196V${y(46)}Z`}
      />
      <path
        className="vd-glass"
        d={`M50 ${y(windowBottom)}L70 ${y(windowTop)}H${semi ? 170 : 160}V${y(windowBottom)}Z`}
      />
      <path
        className="vd-line"
        d={`M${semi ? 184 : 172} ${y(windowTop + 10)}V${y(82)}M${semi ? 156 : 146} ${y(windowBottom - 24)}h18`}
      />
      <path className="vd-lamp" d={`M34 ${y(98)}h28v14H34z`} />
    </>
  );
}

export function VehicleDrawing({
  vehicle,
  fill = 0,
  tone = "dark",
  showDimensions = false,
  className,
}: {
  vehicle: Vehicle;
  /** Доля занятого кузова, 0–1 */
  fill?: number;
  tone?: "dark" | "light";
  showDimensions?: boolean;
  className?: string;
}) {
  const { length, cargo, wheels } = vehicleProfiles[vehicle.id];
  const cargoTop = y(cargo.floor + cargo.height);
  const cargoBottom = y(cargo.floor);
  const cargoRight = cargo.x + cargo.length;
  const extra = showDimensions ? 45 + length / 17 : 0;
  const viewTop = showDimensions ? cargoTop - 95 : 30;
  const isVan = vehicle.id === "van";

  return (
    <svg
      viewBox={`0 ${viewTop} ${length + extra} ${GROUND + 6 - viewTop}`}
      role="img"
      aria-label={`${vehicle.name}, вид сбоку${fill > 0 ? `, кузов занят на ${Math.round(Math.min(fill, 1) * 100)}%` : ""}`}
      className={cn(
        "block h-auto w-full [&_.vd-glass]:fill-(--vd-glass) [&_.vd-glass]:stroke-none [&_.vd-lamp]:fill-signal [&_.vd-lamp]:stroke-none [&_.vd-line]:fill-none",
        tone === "dark"
          ? "text-white/80 [--vd-body:#24404a] [--vd-box:#1b333c] [--vd-glass:#8fb0ba]"
          : "text-graphite [--vd-body:#ffffff] [--vd-box:#ecece5] [--vd-glass:#a9bfc6]",
        className,
      )}
    >
      <g
        fill="var(--vd-body)"
        stroke="currentColor"
        strokeWidth={5}
        strokeLinejoin="round"
      >
        <Cab id={vehicle.id} />
        {!isVan && (
          <rect
            x={cargo.x}
            y={cargoTop}
            width={cargo.length}
            height={cargo.height}
            fill="var(--vd-box)"
          />
        )}
        {isVan && (
          <rect
            x={cargo.x}
            y={cargoTop + 4}
            width={cargo.length}
            height={cargo.height - 4}
            rx={6}
            fill="var(--vd-box)"
            strokeWidth={3}
          />
        )}
      </g>

      {/* Груз заполняет кузов от передней стенки */}
      <rect
        x={cargo.x + 8}
        y={cargoTop + 12}
        width={cargo.length - 16}
        height={cargo.height - 20}
        fill="var(--signal)"
        className="origin-left transition-transform duration-700 ease-road [transform-box:fill-box]"
        style={{ transform: `scaleX(${Math.min(Math.max(fill, 0), 1)})` }}
      />
      {vehicle.id === "semi" && (
        <path
          d={Array.from(
            { length: 9 },
            (_, i) => `M${cargo.x + 136 * (i + 1)} ${cargoTop}V${cargoBottom}`,
          ).join("")}
          stroke="currentColor"
          strokeWidth={2}
          opacity={0.35}
        />
      )}

      {wheels.map((wheel) => (
        <g key={wheel.x} stroke="currentColor" strokeWidth={5}>
          <circle
            cx={wheel.x}
            cy={GROUND - wheel.r}
            r={wheel.r}
            fill="#0b1317"
          />
          <circle
            cx={wheel.x}
            cy={GROUND - wheel.r}
            r={wheel.r * 0.48}
            fill="var(--vd-body)"
            strokeWidth={3}
          />
        </g>
      ))}

      {showDimensions && (
        <g
          stroke="currentColor"
          strokeWidth={3}
          fill="currentColor"
          className="font-semibold"
          fontSize={length / 25}
        >
          <path
            fill="none"
            d={`M${cargo.x} ${cargoTop - 12}V${cargoTop - 48}M${cargoRight} ${cargoTop - 12}V${cargoTop - 48}M${cargo.x} ${cargoTop - 34}H${cargoRight}M${cargoRight + 14} ${cargoTop}H${cargoRight + 50}M${cargoRight + 14} ${cargoBottom}H${cargoRight + 50}M${cargoRight + 34} ${cargoTop}V${cargoBottom}`}
          />
          <text
            x={cargo.x + cargo.length / 2}
            y={cargoTop - 48}
            textAnchor="middle"
            stroke="none"
          >
            {formatNumber(vehicle.body.length)} м
          </text>
          <text
            transform={`translate(${cargoRight + 52 + length / 50} ${cargoTop + cargo.height / 2}) rotate(90)`}
            textAnchor="middle"
            stroke="none"
          >
            {formatNumber(vehicle.body.height)} м
          </text>
        </g>
      )}
    </svg>
  );
}
