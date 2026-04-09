"use client";

import { Fuel, Gauge, Rocket, Thermometer, Users, Wifi } from "lucide-react";
import { Vehicle } from "@/lib/data";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}

function StatCard({ icon, label, value, sub, color = "text-cyan-400" }: StatCardProps) {
  return (
    <div className="bg-[#0c1222] border border-cyan-900/30 rounded-xl p-4 flex items-center gap-3">
      <div className={`${color} opacity-70`}>{icon}</div>
      <div>
        <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider">{label}</p>
        <p className={`text-xl font-bold font-mono ${color}`}>{value}</p>
        {sub && <p className="text-[10px] text-slate-600 font-mono">{sub}</p>}
      </div>
    </div>
  );
}

export default function StatsBar({ vehicles }: { vehicles: Vehicle[] }) {
  const inTransit = vehicles.filter((v) => v.status === "in-transit").length;
  const avgFuel = Math.round(vehicles.reduce((s, v) => s + v.fuel, 0) / vehicles.length);
  const moving = vehicles.filter((v) => v.speed > 0);
  const avgSpeed = Math.round(moving.reduce((s, v) => s + v.speed, 0) / moving.length);
  const connectedVehicles = vehicles.filter((v) => v.signal > 0);
  const avgSignal = Math.round(connectedVehicles.reduce((s, v) => s + v.signal, 0) / connectedVehicles.length);
  const totalPax = vehicles.reduce((s, v) => s + v.passengers, 0);
  const activeVehicles = vehicles.filter((v) => v.status === "in-transit");
  const avgTemp = Math.round(activeVehicles.reduce((s, v) => s + v.hullTemp, 0) / activeVehicles.length);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      <StatCard icon={<Rocket size={20} />} label="In Transit" value={`${inTransit}/${vehicles.length}`} sub="vehicles active" color="text-cyan-400" />
      <StatCard icon={<Fuel size={20} />} label="Avg Fuel" value={`${avgFuel}%`} sub="fleet average" color={avgFuel < 40 ? "text-amber-400" : "text-emerald-400"} />
      <StatCard icon={<Gauge size={20} />} label="Avg Velocity" value={`${(avgSpeed / 1000).toFixed(1)}k`} sub="km/h moving" color="text-violet-400" />
      <StatCard icon={<Users size={20} />} label="Passengers" value={totalPax} sub="souls in transit" color="text-sky-400" />
      <StatCard icon={<Wifi size={20} />} label="Signal" value={`${avgSignal}%`} sub="avg strength" color="text-teal-400" />
      <StatCard icon={<Thermometer size={20} />} label="Hull Temp" value={`${avgTemp}°C`} sub="avg active" color="text-orange-400" />
    </div>
  );
}
