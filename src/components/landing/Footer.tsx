import { Hexagon } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-900/20 py-12 px-4">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Hexagon size={20} className="text-cyan-400" strokeWidth={1.5} />
            <span className="text-sm font-mono font-bold text-cyan-400 tracking-wider">HELIX & CO.</span>
          </div>
          <div className="flex items-center gap-8 text-[11px] font-mono text-slate-600">
            <a href="#vehicles" className="hover:text-slate-400 transition-colors">Vehicles</a>
            <Link href="/command" className="hover:text-slate-400 transition-colors">Mission Control</Link>
            <span>Careers</span>
            <span>Contact</span>
          </div>
          <p className="text-[10px] font-mono text-slate-700">
            Helix & Co. Interplanetary Systems
          </p>
        </div>
      </div>
    </footer>
  );
}
