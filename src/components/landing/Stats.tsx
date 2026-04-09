"use client";

const stats = [
  { value: "47", label: "Vehicles In Service", suffix: "" },
  { value: "12", label: "Active Missions", suffix: "" },
  { value: "3.2B", label: "Km Traveled", suffix: "+" },
  { value: "18,400", label: "Passengers Transported", suffix: "+" },
  { value: "6", label: "Orbital Shipyards", suffix: "" },
  { value: "99.97", label: "Mission Success Rate", suffix: "%" },
];

export default function Stats() {
  return (
    <section className="py-20 px-4 border-y border-cyan-900/20">
      <div className="max-w-[1400px] mx-auto">
        <p className="text-[11px] font-mono text-cyan-500 tracking-[0.3em] uppercase mb-10 text-center">By The Numbers</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-mono font-bold text-white mb-1">
                {s.value}<span className="text-cyan-500">{s.suffix}</span>
              </p>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
