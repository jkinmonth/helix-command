"use client";

import { Factory, Cpu, Shield, Wrench, Orbit, Zap } from "lucide-react";

const capabilities = [
  {
    icon: <Factory size={24} />,
    title: "Orbital Shipyards",
    description: "Six zero-gravity manufacturing stations in Earth and Lunar orbit. Purpose-built for assembling vessels too large for surface launch.",
  },
  {
    icon: <Cpu size={24} />,
    title: "AI-Driven Assembly",
    description: "Autonomous robotic fabrication with real-time quality analysis. Every weld, seal, and circuit verified by machine vision.",
  },
  {
    icon: <Shield size={24} />,
    title: "Radiation Hardening",
    description: "Proprietary multi-layer composite shielding rated for deep space transit. Class IV through Class VI protection tiers.",
  },
  {
    icon: <Zap size={24} />,
    title: "Fusion Propulsion",
    description: "In-house fusion drive manufacturing. From compact shuttle drives to the massive dual-core systems powering our cruiser class.",
  },
  {
    icon: <Orbit size={24} />,
    title: "Lunar Foundry",
    description: "Surface-based smelting and fabrication using lunar regolith. Hull plating, structural members, and radiation shielding produced on-site.",
  },
  {
    icon: <Wrench size={24} />,
    title: "Fleet Maintenance",
    description: "Full lifecycle support — from maiden voyage to decommission. Orbital drydock facilities for refit, repair, and upgrade.",
  },
];

export default function Manufacturing() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] font-mono text-cyan-500 tracking-[0.3em] uppercase mb-3">How We Build</p>
          <h2 className="text-3xl md:text-5xl font-mono font-bold text-white mb-4">Manufacturing</h2>
          <p className="text-slate-500 font-mono text-sm max-w-xl mx-auto">
            From raw regolith to finished spacecraft. Vertically integrated manufacturing
            across Earth orbit, Lunar surface, and deep space stations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="group bg-[#0c1222] border border-cyan-900/20 rounded-xl p-6 hover:border-cyan-800/40 transition-all duration-300"
            >
              <div className="text-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity mb-4">
                {c.icon}
              </div>
              <h3 className="text-base font-mono font-semibold text-white mb-2">{c.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{c.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
