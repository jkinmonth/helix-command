"use client";

import Link from "next/link";
import { MISSIONS } from "@/lib/data";
import { ArrowRight } from "lucide-react";

const PRIORITY_DOT: Record<string, string> = {
  critical: "bg-red-400",
  high: "bg-amber-400",
  medium: "bg-cyan-400",
  low: "bg-slate-400",
};

const STATUS_TEXT: Record<string, string> = {
  "in-progress": "text-cyan-400",
  queued: "text-slate-500",
  completed: "text-emerald-400",
};

export default function Operations() {
  return (
    <section className="py-24 px-4 border-t border-cyan-900/20">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <p className="text-[11px] font-mono text-cyan-500 tracking-[0.3em] uppercase mb-3">What We Do</p>
            <h2 className="text-3xl md:text-5xl font-mono font-bold text-white mb-6">Operations</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Helix doesn&apos;t just build ships — we fly them. Our mission control center
              coordinates dozens of simultaneous operations across the inner solar system,
              from routine cargo runs to crewed deep space expeditions.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">
              Real-time telemetry, AI-assisted navigation, and 24/7 flight operations
              ensure every mission arrives safely. Every vehicle. Every passenger. Every time.
            </p>
            <Link
              href="/command"
              className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg font-mono text-sm tracking-wider hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all"
            >
              OPEN MISSION CONTROL
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Live missions preview */}
          <div className="bg-[#0c1222] border border-cyan-900/20 rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-cyan-900/20 flex items-center justify-between">
              <h3 className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Live Missions</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="divide-y divide-cyan-900/10">
              {MISSIONS.filter((m) => m.status !== "completed").map((m) => (
                <div key={m.id} className="px-5 py-3 flex items-center gap-3">
                  <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[m.priority]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-mono text-slate-300 truncate">{m.name}</p>
                  </div>
                  <div className="w-20 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-mono w-12 text-right ${STATUS_TEXT[m.status]}`}>
                    {m.progress > 0 ? `${m.progress}%` : "queued"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
