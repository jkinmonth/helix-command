export interface VehicleModel {
  id: string;
  name: string;
  class: string;
  description: string;
  specs: { label: string; value: string }[];
  status: "production" | "in-service" | "prototype";
  image: string; // CSS gradient placeholder
  passengers: number;
  range: string;
  topSpeed: string;
}

export const VEHICLE_LINEUP: VehicleModel[] = [
  {
    id: "v1",
    name: "Artemis-Class Cruiser",
    class: "Passenger Cruiser",
    description: "Our flagship interplanetary passenger vessel. Designed for Earth-Mars transit with full artificial gravity rings, carrying up to 200 passengers in comfort across the inner solar system.",
    specs: [
      { label: "Length", value: "182m" },
      { label: "Mass", value: "45,000t" },
      { label: "Propulsion", value: "Dual Fusion Drive" },
      { label: "Gravity", value: "0.8g centrifugal" },
      { label: "Life Support", value: "24-month rated" },
      { label: "Shielding", value: "Class IV Radiation" },
    ],
    status: "in-service",
    image: "from-cyan-900/40 via-slate-900 to-cyan-950/30",
    passengers: 200,
    range: "Mars orbit (225M km)",
    topSpeed: "58,000 km/h",
  },
  {
    id: "v2",
    name: "Titan Heavy Freighter",
    class: "Cargo Freighter",
    description: "The backbone of interplanetary logistics. Modular cargo bays can be configured for raw materials, prefab habitat modules, or pressurized sensitive cargo. Autonomous or crewed operation.",
    specs: [
      { label: "Length", value: "240m" },
      { label: "Payload", value: "12,000t" },
      { label: "Propulsion", value: "Ion Cluster Array" },
      { label: "Autonomy", value: "Full AI nav capable" },
      { label: "Docking", value: "Universal port x4" },
      { label: "Cargo Bays", value: "8 modular" },
    ],
    status: "in-service",
    image: "from-amber-900/30 via-slate-900 to-amber-950/20",
    passengers: 0,
    range: "Jupiter orbit (778M km)",
    topSpeed: "45,000 km/h",
  },
  {
    id: "v3",
    name: "Valkyrie Shuttle",
    class: "Orbital Shuttle",
    description: "Rapid surface-to-orbit personnel transport. VTOL capable on any body up to 1.2g. The workhorse of every colony, moving crew between surface operations and orbital stations.",
    specs: [
      { label: "Length", value: "38m" },
      { label: "Mass", value: "850t" },
      { label: "Propulsion", value: "Hybrid Aero/Vacuum" },
      { label: "VTOL", value: "Up to 1.2g surface" },
      { label: "Turnaround", value: "4 hours" },
      { label: "Landing Gear", value: "All-terrain adaptive" },
    ],
    status: "in-service",
    image: "from-violet-900/30 via-slate-900 to-violet-950/20",
    passengers: 24,
    range: "LEO / Lunar surface",
    topSpeed: "28,000 km/h",
  },
  {
    id: "v4",
    name: "Pathfinder Probe",
    class: "Deep Space Probe",
    description: "Autonomous exploration and communications relay platform. Solar sail and RTG hybrid power enables decades-long missions to the outer solar system and beyond.",
    specs: [
      { label: "Length", value: "12m" },
      { label: "Mass", value: "4.2t" },
      { label: "Propulsion", value: "Solar Sail + Ion" },
      { label: "Power", value: "RTG + Solar hybrid" },
      { label: "Comms", value: "Quantum-link relay" },
      { label: "Mission Life", value: "30+ years" },
    ],
    status: "in-service",
    image: "from-teal-900/30 via-slate-900 to-teal-950/20",
    passengers: 0,
    range: "Outer solar system",
    topSpeed: "62,000 km/h",
  },
  {
    id: "v5",
    name: "Horizon-Class Explorer",
    class: "Deep Space Cruiser",
    description: "Next-generation vessel for crewed missions beyond Mars. Experimental antimatter-assisted propulsion cuts Jupiter transit to 14 months. Fully self-sustaining biosphere onboard.",
    specs: [
      { label: "Length", value: "310m" },
      { label: "Mass", value: "78,000t" },
      { label: "Propulsion", value: "Antimatter-Fusion" },
      { label: "Biosphere", value: "Closed-loop ecosystem" },
      { label: "Medical", value: "Full surgical bay" },
      { label: "Shielding", value: "Class VI Mag-Field" },
    ],
    status: "prototype",
    image: "from-rose-900/30 via-slate-900 to-rose-950/20",
    passengers: 48,
    range: "Saturn orbit (1.4B km)",
    topSpeed: "92,000 km/h",
  },
  {
    id: "v6",
    name: "Lunar Hauler Mk.IV",
    class: "Surface Transport",
    description: "Purpose-built for lunar regolith mining and colony construction. Pressurized cab, autonomous convoy mode, and integrated crane systems for habitat module placement.",
    specs: [
      { label: "Length", value: "22m" },
      { label: "Payload", value: "180t surface" },
      { label: "Drive", value: "Electric multi-wheel" },
      { label: "Power", value: "Fission micro-reactor" },
      { label: "Cab", value: "Pressurized 2-crew" },
      { label: "Autonomy", value: "Convoy AI capable" },
    ],
    status: "production",
    image: "from-emerald-900/30 via-slate-900 to-emerald-950/20",
    passengers: 2,
    range: "Lunar surface (unlimited)",
    topSpeed: "80 km/h",
  },
];
