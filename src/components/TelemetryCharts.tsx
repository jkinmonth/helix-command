"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TELEMETRY_HISTORY } from "@/lib/data";

const charts = [
  { key: "activeVehicles", label: "Active Vehicles", color: "#22d3ee", domain: [0, 14] },
  { key: "avgVelocity", label: "Avg Velocity (km/h)", color: "#a78bfa", domain: [0, 50000] },
  { key: "fuelConsumption", label: "Fuel Burn (t/hr)", color: "#fb923c", domain: [0, 1600] },
  { key: "passengers", label: "Passengers In Transit", color: "#34d399", domain: [0, 250] },
] as const;

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "#0c1222",
        border: "1px solid #22d3ee",
        borderRadius: 6,
        padding: "6px 10px",
        fontFamily: "monospace",
        fontSize: 11,
        color: "#e2e8f0",
      }}
    >
      <p style={{ color: "#64748b", marginBottom: 2 }}>{label}</p>
      <p style={{ fontWeight: 600 }}>{payload[0].value.toLocaleString()}</p>
    </div>
  );
}

export default function TelemetryCharts() {
  return (
    <div className="bg-[#0c1222] border border-cyan-900/30 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-cyan-900/20">
        <h2 className="text-sm font-mono font-semibold text-cyan-400 uppercase tracking-wider">
          24h Telemetry
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-cyan-900/20">
        {charts.map((c) => (
          <div key={c.key} className="p-4">
            <p
              className="text-[10px] font-mono uppercase tracking-wider mb-2"
              style={{ color: c.color }}
            >
              {c.label}
            </p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={TELEMETRY_HISTORY}>
                <defs>
                  <linearGradient
                    id={`grad-${c.key}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={c.color} stopOpacity={0.3} />
                    <stop
                      offset="100%"
                      stopColor={c.color}
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" tick={false} axisLine={false} />
                <YAxis domain={c.domain} hide />
                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ stroke: "#22d3ee", strokeOpacity: 0.2 }}
                />
                <Area
                  type="monotone"
                  dataKey={c.key}
                  stroke={c.color}
                  fill={`url(#grad-${c.key})`}
                  strokeWidth={1.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>
    </div>
  );
}
