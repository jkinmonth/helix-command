"use client";

import { Vehicle } from "@/lib/data";
import { Fuel, Thermometer, Users, Wifi } from "lucide-react";

const STATUS_BADGE: Record<Vehicle["status"], string> = {
  "in-transit": "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
  docked: "bg-violet-500/10 text-violet-400 border-violet-500/30",
  orbiting: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  maintenance: "bg-orange-500/10 text-orange-400 border-orange-500/30",
  offline: "bg-red-500/10 text-red-400 border-red-500/30",
};

const TYPE_BADGE: Record<Vehicle["type"], string> = {
  shuttle: "text-sky-400",
  freighter: "text-amber-300",
  cruiser: "text-emerald-400",
  probe: "text-violet-400",
};

function formatAlt(alt: number): string {
  if (alt === 0) return "—";
  if (alt >= 1000000) return `${(alt / 1000000).toFixed(1)}M km`;
  if (alt >= 1000) return `${(alt / 1000).toFixed(0)}k km`;
  return `${alt} km`;
}

function formatSpeed(speed: number): string {
  if (speed === 0) return "—";
  if (speed >= 10000) return `${(speed / 1000).toFixed(1)}k km/h`;
  return `${speed} km/h`;
}

export default function FleetTable({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="bg-[#0c1222] border border-cyan-900/30 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-cyan-900/20">
        <h2 className="text-sm font-mono font-semibold text-cyan-400 uppercase tracking-wider">Fleet Manifest</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="text-slate-500 border-b border-cyan-900/20">
              <th className="text-left px-4 py-2">ID</th>
              <th className="text-left px-4 py-2">Vessel</th>
              <th className="text-left px-4 py-2">Type</th>
              <th className="text-left px-4 py-2">Status</th>
              <th className="text-left px-4 py-2">Mission</th>
              <th className="text-right px-4 py-2"><Fuel size={12} className="inline" /></th>
              <th className="text-right px-4 py-2">Alt</th>
              <th className="text-right px-4 py-2">Vel</th>
              <th className="text-right px-4 py-2"><Users size={12} className="inline" /></th>
              <th className="text-right px-4 py-2"><Wifi size={12} className="inline" /></th>
              <th className="text-right px-4 py-2"><Thermometer size={12} className="inline" /></th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b border-cyan-900/10 hover:bg-cyan-900/5 transition-colors">
                <td className="px-4 py-2.5 text-cyan-300 font-semibold">{v.id}</td>
                <td className="px-4 py-2.5 text-slate-300">{v.name}</td>
                <td className={`px-4 py-2.5 uppercase text-[10px] font-bold ${TYPE_BADGE[v.type]}`}>{v.type}</td>
                <td className="px-4 py-2.5">
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] uppercase ${STATUS_BADGE[v.status]}`}>
                    {v.status}
                  </span>
                </td>
                <td className="px-4 py-2.5 text-slate-400 max-w-[200px] truncate">{v.mission}</td>
                <td className={`px-4 py-2.5 text-right ${v.fuel < 25 ? "text-red-400" : v.fuel < 50 ? "text-amber-400" : "text-emerald-400"}`}>
                  {v.fuel}%
                </td>
                <td className="px-4 py-2.5 text-right text-sky-300">{formatAlt(v.altitude)}</td>
                <td className="px-4 py-2.5 text-right text-violet-300">{formatSpeed(v.speed)}</td>
                <td className="px-4 py-2.5 text-right text-slate-300">{v.passengers > 0 ? v.passengers : "—"}</td>
                <td className="px-4 py-2.5 text-right text-teal-300">{v.signal > 0 ? `${v.signal}%` : "—"}</td>
                <td className="px-4 py-2.5 text-right text-orange-300">{v.hullTemp}°C</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
