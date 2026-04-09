"use client";

import { ALERTS } from "@/lib/data";
import { AlertTriangle, Info, XCircle } from "lucide-react";

const ICON_MAP = {
  warning: <AlertTriangle size={14} className="text-amber-400" />,
  critical: <XCircle size={14} className="text-red-400" />,
  info: <Info size={14} className="text-cyan-400" />,
};

const BG_MAP = {
  warning: "border-l-amber-500/50",
  critical: "border-l-red-500/50",
  info: "border-l-cyan-500/50",
};

export default function AlertFeed() {
  return (
    <div className="bg-[#0c1222] border border-cyan-900/30 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-cyan-900/20 flex items-center justify-between">
        <h2 className="text-sm font-mono font-semibold text-cyan-400 uppercase tracking-wider">Alerts</h2>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/30">
          {ALERTS.filter((a) => a.type === "critical").length} critical
        </span>
      </div>
      <div className="divide-y divide-cyan-900/10 max-h-[280px] overflow-y-auto">
        {ALERTS.map((a) => (
          <div key={a.id} className={`px-4 py-2.5 flex items-start gap-2.5 border-l-2 ${BG_MAP[a.type]} hover:bg-cyan-900/5 transition-colors`}>
            <div className="mt-0.5">{ICON_MAP[a.type]}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono text-slate-300 leading-relaxed">{a.message}</p>
              <p className="text-[10px] font-mono text-slate-600 mt-0.5">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
