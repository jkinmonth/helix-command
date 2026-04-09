import { Hexagon } from "lucide-react";
import { VEHICLES, MISSIONS } from "@/lib/data";
import StatsBar from "@/components/StatsBar";
import FleetMap from "@/components/DroneMap";
import FleetTable from "@/components/DroneTable";
import MissionPanel from "@/components/MissionPanel";
import TelemetryCharts from "@/components/TelemetryCharts";
import AlertFeed from "@/components/AlertFeed";

export default function Home() {
  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <header className="border-b border-cyan-900/30 bg-[#0a0e17]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Hexagon size={28} className="text-cyan-400" strokeWidth={1.5} />
            <div>
              <h1 className="text-base font-mono font-bold text-cyan-400 tracking-wider">HELIX COMMAND</h1>
              <p className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">Interplanetary Vehicle Operations</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono text-emerald-400">ALL SYSTEMS NOMINAL</span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {new Date().toISOString().replace("T", " ").slice(0, 19)} UTC
            </span>
          </div>
        </div>
      </header>

      {/* Dashboard */}
      <main className="max-w-[1600px] mx-auto px-4 py-6 space-y-4">
        <StatsBar vehicles={VEHICLES} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FleetMap vehicles={VEHICLES} />
          </div>
          <div>
            <MissionPanel missions={MISSIONS} />
          </div>
        </div>

        <TelemetryCharts />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <FleetTable vehicles={VEHICLES} />
          </div>
          <div>
            <AlertFeed />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-900/20 mt-8">
        <div className="max-w-[1600px] mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-[10px] font-mono text-slate-600">HELIX & CO. INTERPLANETARY SYSTEMS</span>
          <span className="text-[10px] font-mono text-slate-600">v2.4.1-alpha</span>
        </div>
      </footer>
    </div>
  );
}
