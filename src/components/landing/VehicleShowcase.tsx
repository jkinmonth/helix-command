"use client";

import { VEHICLE_LINEUP } from "@/lib/vehicles";
import { Rocket, Users, Gauge, Navigation } from "lucide-react";

const STATUS_STYLE = {
  "in-service": "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  production: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  prototype: "bg-violet-500/10 text-violet-400 border-violet-500/30",
};

export default function VehicleShowcase() {
  return (
    <section id="vehicles" className="py-24 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] font-mono text-cyan-500 tracking-[0.3em] uppercase mb-3">What We Build</p>
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-white mb-4">Vehicle Lineup</h2>
          <p className="text-slate-500 font-mono text-sm max-w-xl mx-auto">
            Six classes of vehicle — from surface crawlers to deep space explorers.
            Every one engineered at our orbital shipyards.
          </p>
        </div>

        <div className="space-y-6">
          {VEHICLE_LINEUP.map((v, idx) => (
            <div
              key={v.id}
              className="group bg-[#0c1222] border border-cyan-900/20 rounded-2xl overflow-hidden hover:border-cyan-800/40 transition-all duration-500"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-5 ${idx % 2 === 1 ? "lg:direction-rtl" : ""}`}>
                {/* Visual panel */}
                <div className={`lg:col-span-2 relative min-h-[240px] bg-gradient-to-br ${v.image} flex items-center justify-center overflow-hidden`}>
                  {/* Abstract vehicle silhouette using geometric shapes */}
                  <div className="relative w-full h-full flex items-center justify-center">
                    <svg viewBox="0 0 200 120" className="w-3/4 h-auto opacity-20 group-hover:opacity-30 transition-opacity duration-700">
                      {v.class === "Passenger Cruiser" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-cyan-400">
                          <ellipse cx="100" cy="60" rx="80" ry="15" />
                          <ellipse cx="100" cy="60" rx="60" ry="25" strokeDasharray="4 2" />
                          <line x1="20" y1="60" x2="180" y2="60" />
                          <circle cx="100" cy="60" r="8" />
                          <path d="M30,60 Q100,20 170,60" />
                          <path d="M30,60 Q100,100 170,60" />
                        </g>
                      )}
                      {v.class === "Cargo Freighter" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-amber-400">
                          <rect x="30" y="35" width="140" height="50" rx="4" />
                          <line x1="65" y1="35" x2="65" y2="85" strokeDasharray="3 2" />
                          <line x1="100" y1="35" x2="100" y2="85" strokeDasharray="3 2" />
                          <line x1="135" y1="35" x2="135" y2="85" strokeDasharray="3 2" />
                          <polygon points="170,45 195,60 170,75" />
                          <rect x="10" y="50" width="20" height="20" rx="2" />
                        </g>
                      )}
                      {v.class === "Orbital Shuttle" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-violet-400">
                          <path d="M100,15 L130,90 L100,80 L70,90 Z" />
                          <ellipse cx="100" cy="50" rx="15" ry="30" />
                          <line x1="70" y1="90" x2="55" y2="110" />
                          <line x1="130" y1="90" x2="145" y2="110" />
                          <circle cx="100" cy="40" r="5" />
                        </g>
                      )}
                      {v.class === "Deep Space Probe" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-teal-400">
                          <rect x="85" y="30" width="30" height="60" rx="3" />
                          <line x1="60" y1="60" x2="85" y2="60" />
                          <line x1="115" y1="60" x2="140" y2="60" />
                          <rect x="35" y="45" width="25" height="30" rx="1" strokeDasharray="2 1" />
                          <rect x="140" y="45" width="25" height="30" rx="1" strokeDasharray="2 1" />
                          <circle cx="100" cy="50" r="4" />
                          <line x1="100" y1="30" x2="100" y2="15" />
                          <circle cx="100" cy="12" r="3" />
                        </g>
                      )}
                      {v.class === "Deep Space Cruiser" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-rose-400">
                          <ellipse cx="100" cy="60" rx="85" ry="20" />
                          <ellipse cx="100" cy="60" rx="65" ry="35" strokeDasharray="4 2" />
                          <ellipse cx="100" cy="60" rx="40" ry="12" />
                          <circle cx="100" cy="60" r="10" />
                          <circle cx="100" cy="60" r="3" fill="currentColor" opacity="0.3" />
                          <line x1="15" y1="60" x2="185" y2="60" opacity="0.3" />
                        </g>
                      )}
                      {v.class === "Surface Transport" && (
                        <g stroke="currentColor" strokeWidth="0.5" fill="none" className="text-emerald-400">
                          <rect x="25" y="40" width="150" height="35" rx="5" />
                          <rect x="25" y="30" width="50" height="15" rx="3" />
                          <circle cx="55" cy="85" r="10" />
                          <circle cx="100" cy="85" r="10" />
                          <circle cx="145" cy="85" r="10" />
                          <line x1="25" y1="75" x2="175" y2="75" />
                          <rect x="130" y="25" width="30" height="15" rx="2" strokeDasharray="2 1" />
                        </g>
                      )}
                    </svg>
                  </div>

                  {/* Status badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`px-2.5 py-1 rounded-full border text-[10px] font-mono uppercase font-bold ${STATUS_STYLE[v.status]}`}>
                      {v.status}
                    </span>
                  </div>

                  {/* Class label */}
                  <div className="absolute bottom-4 left-4">
                    <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">{v.class}</span>
                  </div>
                </div>

                {/* Info panel */}
                <div className="lg:col-span-3 p-6 lg:p-8 flex flex-col justify-center">
                  <h3 className="text-xl md:text-2xl font-mono font-bold text-white mb-2">{v.name}</h3>
                  <p className="text-sm text-slate-400 mb-6 leading-relaxed">{v.description}</p>

                  {/* Quick stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-cyan-500 opacity-60" />
                      <div>
                        <p className="text-[10px] font-mono text-slate-600 uppercase">Capacity</p>
                        <p className="text-sm font-mono text-white">{v.passengers > 0 ? `${v.passengers} pax` : "Unmanned"}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Navigation size={14} className="text-cyan-500 opacity-60" />
                      <div>
                        <p className="text-[10px] font-mono text-slate-600 uppercase">Range</p>
                        <p className="text-sm font-mono text-white">{v.range}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge size={14} className="text-cyan-500 opacity-60" />
                      <div>
                        <p className="text-[10px] font-mono text-slate-600 uppercase">Top Speed</p>
                        <p className="text-sm font-mono text-white">{v.topSpeed}</p>
                      </div>
                    </div>
                  </div>

                  {/* Specs grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-2">
                    {v.specs.map((s) => (
                      <div key={s.label} className="flex items-baseline justify-between gap-2 border-b border-cyan-900/10 py-1.5">
                        <span className="text-[10px] font-mono text-slate-600 uppercase whitespace-nowrap">{s.label}</span>
                        <span className="text-xs font-mono text-slate-300">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
