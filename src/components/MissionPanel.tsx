"use client";

import { Mission } from "@/lib/data";

const PRIORITY_COLORS: Record<Mission["priority"], string> = {
  critical: "text-red-400",
  high: "text-amber-400",
  medium: "text-cyan-400",
  low: "text-slate-400",
};

const STATUS_COLORS: Record<Mission["status"], string> = {
  "in-progress": "bg-cyan-500",
  queued: "bg-slate-500",
  completed: "bg-emerald-500",
};

export default function MissionPanel({ missions }: { missions: Mission[] }) {
  return (
    <div className="bg-[#0c1222] border border-cyan-900/30 rounded-xl overflow-hidden h-full">
      <div className="px-4 py-3 border-b border-cyan-900/20">
        <h2 className="text-sm font-mono font-semibold text-cyan-400 uppercase tracking-wider">Active Missions</h2>
      </div>
      <div className="divide-y divide-cyan-900/10">
        {missions.map((m) => (
          <div key={m.id} className="px-4 py-3 hover:bg-cyan-900/5 transition-colors">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-slate-500">{m.id}</span>
                <span className="text-xs font-mono text-slate-200">{m.name}</span>
              </div>
              <span className={`text-[10px] font-mono uppercase font-bold ${PRIORITY_COLORS[m.priority]}`}>
                {m.priority}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${STATUS_COLORS[m.status]}`}
                  style={{ width: `${m.progress}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-slate-500 w-8 text-right">{m.progress}%</span>
              <span className="text-[10px] font-mono text-slate-600">{m.vehicles} veh</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
