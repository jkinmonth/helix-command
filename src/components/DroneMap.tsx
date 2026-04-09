"use client";

import { Vehicle } from "@/lib/data";

const STATUS_COLORS: Record<Vehicle["status"], string> = {
  "in-transit": "#22d3ee",
  docked: "#a78bfa",
  orbiting: "#fbbf24",
  maintenance: "#fb923c",
  offline: "#ef4444",
};

const TYPE_LABEL: Record<Vehicle["type"], string> = {
  shuttle: "SHT",
  freighter: "FRT",
  cruiser: "CRS",
  probe: "PRB",
};

export default function FleetMap({ vehicles }: { vehicles: Vehicle[] }) {
  const centerLat = 37.775;
  const centerLng = -122.418;
  const scale = 30000;

  function toX(lng: number) { return 50 + (lng - centerLng) * scale; }
  function toY(lat: number) { return 50 - (lat - centerLat) * scale; }

  return (
    <div className="relative w-full h-full min-h-[400px] rounded-xl bg-[#0c1222] border border-cyan-900/30 overflow-hidden grid-bg">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
        {/* Orbital rings */}
        {[12, 24, 36, 48].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="rgba(34,211,238,0.05)" strokeWidth="0.15" strokeDasharray="1 1" />
        ))}
        <line x1="50" y1="2" x2="50" y2="98" stroke="rgba(34,211,238,0.04)" strokeWidth="0.1" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="rgba(34,211,238,0.04)" strokeWidth="0.1" />
        <line x1="10" y1="10" x2="90" y2="90" stroke="rgba(34,211,238,0.03)" strokeWidth="0.1" />
        <line x1="90" y1="10" x2="10" y2="90" stroke="rgba(34,211,238,0.03)" strokeWidth="0.1" />

        {/* Vehicles */}
        {vehicles.map((v) => {
          const x = toX(v.lng);
          const y = toY(v.lat);
          const color = STATUS_COLORS[v.status];
          return (
            <g key={v.id}>
              {v.status === "in-transit" && (
                <>
                  <circle cx={x} cy={y} r="3" fill="none" stroke={color} strokeWidth="0.12" opacity="0.3">
                    <animate attributeName="r" values="2;6;2" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
                  </circle>
                  {/* Trajectory line */}
                  <line x1={x} y1={y} x2={x + 4} y2={y - 2} stroke={color} strokeWidth="0.1" opacity="0.2" strokeDasharray="0.5 0.5" />
                </>
              )}
              {/* Vehicle marker */}
              <polygon
                points={`${x},${y - 1.5} ${x + 1},${y + 1} ${x},${y + 0.5} ${x - 1},${y + 1}`}
                fill={color}
                opacity="0.9"
              />
              {/* Label */}
              <text x={x} y={y - 3} textAnchor="middle" fill={color} fontSize="1.5" fontFamily="monospace" opacity="0.9">
                {v.id}
              </text>
              <text x={x} y={y + 3.5} textAnchor="middle" fill="rgba(148,163,184,0.5)" fontSize="1.2" fontFamily="monospace">
                {TYPE_LABEL[v.type]}
              </text>
            </g>
          );
        })}

        {/* Spaceport marker */}
        <circle cx="50" cy="50" r="2" fill="none" stroke="rgba(34,211,238,0.25)" strokeWidth="0.3" />
        <circle cx="50" cy="50" r="0.6" fill="rgba(34,211,238,0.3)" />
        <text x="50" y="55" textAnchor="middle" fill="rgba(34,211,238,0.4)" fontSize="2" fontFamily="monospace">
          SPACEPORT
        </text>
      </svg>

      {/* Legend */}
      <div className="absolute bottom-3 left-3 flex gap-3 text-[10px] font-mono">
        {Object.entries(STATUS_COLORS).map(([status, color]) => (
          <span key={status} className="flex items-center gap-1 opacity-60">
            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: color }} />
            {status}
          </span>
        ))}
      </div>
    </div>
  );
}
