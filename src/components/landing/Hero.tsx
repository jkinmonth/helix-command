"use client";

import { Hexagon, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated star field */}
      <div className="absolute inset-0">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-[1px] h-[1px] bg-white rounded-full"
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              opacity: 0.15 + (i % 5) * 0.15,
              animation: `pulse-glow ${2 + (i % 4)}s ease-in-out ${(i % 7) * 0.3}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Orbital rings decoration */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] rounded-full border border-cyan-500/[0.04] rotate-12" />
        <div className="absolute w-[400px] h-[400px] md:w-[650px] md:h-[650px] rounded-full border border-cyan-500/[0.06] -rotate-6" />
        <div className="absolute w-[200px] h-[200px] md:w-[400px] md:h-[400px] rounded-full border border-cyan-500/[0.08]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="flex items-center justify-center gap-3 mb-8">
          <Hexagon size={40} className="text-cyan-400" strokeWidth={1} />
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-mono font-bold tracking-tight mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            HELIX & CO.
          </span>
        </h1>

        <p className="text-lg md:text-2xl font-mono text-slate-400 mb-3 tracking-wide">
          Interplanetary Vehicle Systems
        </p>

        <p className="text-sm md:text-base text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
          We design, manufacture, and operate the vehicles that connect worlds.
          From lunar surface haulers to deep space cruisers — Helix builds the future of human expansion.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#vehicles"
            className="px-8 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg font-mono text-sm tracking-wider hover:bg-cyan-500/20 hover:border-cyan-400/50 transition-all"
          >
            EXPLORE FLEET
          </a>
          <Link
            href="/command"
            className="px-8 py-3 bg-white/5 border border-white/10 text-slate-300 rounded-lg font-mono text-sm tracking-wider hover:bg-white/10 hover:border-white/20 transition-all"
          >
            MISSION CONTROL
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 animate-bounce">
        <ChevronDown size={24} className="text-slate-600" />
      </div>
    </section>
  );
}
