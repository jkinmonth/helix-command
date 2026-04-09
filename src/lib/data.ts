export interface Vehicle {
  id: string;
  name: string;
  type: "shuttle" | "freighter" | "cruiser" | "probe";
  status: "in-transit" | "docked" | "orbiting" | "maintenance" | "offline";
  fuel: number;
  altitude: number;
  speed: number;
  lat: number;
  lng: number;
  mission: string;
  signal: number;
  hullTemp: number;
  passengers: number;
}

export interface Mission {
  id: string;
  name: string;
  status: "in-progress" | "queued" | "completed";
  vehicles: number;
  progress: number;
  priority: "critical" | "high" | "medium" | "low";
}

export const VEHICLES: Vehicle[] = [
  { id: "HX-001", name: "Artemis I", type: "cruiser", status: "in-transit", fuel: 87, altitude: 380000, speed: 28200, lat: 37.7749, lng: -122.4194, mission: "Earth → Mars Transfer", signal: 98, hullTemp: 142, passengers: 64 },
  { id: "HX-002", name: "Cargo Titan", type: "freighter", status: "in-transit", fuel: 62, altitude: 420000, speed: 24800, lat: 37.7751, lng: -122.4180, mission: "Lunar Supply Run", signal: 95, hullTemp: 89, passengers: 0 },
  { id: "HX-003", name: "Horizon", type: "shuttle", status: "orbiting", fuel: 23, altitude: 540, speed: 7800, lat: 37.7740, lng: -122.4200, mission: "LEO Station Transfer", signal: 88, hullTemp: 45, passengers: 12 },
  { id: "HX-004", name: "Pathfinder", type: "probe", status: "in-transit", fuel: 91, altitude: 2200000, speed: 58000, lat: 37.7760, lng: -122.4170, mission: "Jupiter Flyby Recon", signal: 42, hullTemp: -120, passengers: 0 },
  { id: "HX-005", name: "Starliner Echo", type: "cruiser", status: "docked", fuel: 100, altitude: 420, speed: 0, lat: 37.7745, lng: -122.4195, mission: "Boarding — Bay 7", signal: 100, hullTemp: 22, passengers: 0 },
  { id: "HX-006", name: "Nebula Freight", type: "freighter", status: "in-transit", fuel: 74, altitude: 890000, speed: 32100, lat: 37.7755, lng: -122.4160, mission: "Mars Colony Resupply", signal: 78, hullTemp: 95, passengers: 0 },
  { id: "HX-007", name: "Valkyrie", type: "shuttle", status: "maintenance", fuel: 45, altitude: 0, speed: 0, lat: 37.7748, lng: -122.4192, mission: "Thruster Overhaul", signal: 0, hullTemp: 18, passengers: 0 },
  { id: "HX-008", name: "Solar Wind", type: "cruiser", status: "in-transit", fuel: 56, altitude: 620000, speed: 31500, lat: 37.7738, lng: -122.4210, mission: "Venus Orbital Insertion", signal: 85, hullTemp: 210, passengers: 128 },
  { id: "HX-009", name: "Relay IX", type: "probe", status: "in-transit", fuel: 81, altitude: 5400000, speed: 45000, lat: 37.7762, lng: -122.4155, mission: "Deep Space Comms", signal: 31, hullTemp: -180, passengers: 0 },
  { id: "HX-010", name: "Pioneer", type: "cruiser", status: "offline", fuel: 0, altitude: 0, speed: 0, lat: 37.7743, lng: -122.4188, mission: "Signal Lost — Last: Asteroid Belt", signal: 0, hullTemp: 0, passengers: 0 },
  { id: "HX-011", name: "Pegasus Express", type: "shuttle", status: "in-transit", fuel: 69, altitude: 340, speed: 7600, lat: 37.7770, lng: -122.4145, mission: "Suborbital Passenger Hop", signal: 93, hullTemp: 38, passengers: 6 },
  { id: "HX-012", name: "Orion Heavy", type: "freighter", status: "orbiting", fuel: 15, altitude: 450, speed: 7700, lat: 37.7735, lng: -122.4215, mission: "Fuel Critical — Awaiting Dock", signal: 78, hullTemp: 41, passengers: 0 },
];

export const MISSIONS: Mission[] = [
  { id: "M-001", name: "Earth → Mars Passenger Transfer", status: "in-progress", vehicles: 2, progress: 72, priority: "critical" },
  { id: "M-002", name: "Lunar Colony Resupply", status: "in-progress", vehicles: 1, progress: 45, priority: "high" },
  { id: "M-003", name: "Venus Orbital Survey", status: "in-progress", vehicles: 1, progress: 88, priority: "medium" },
  { id: "M-004", name: "Jupiter Flyby Reconnaissance", status: "in-progress", vehicles: 1, progress: 34, priority: "high" },
  { id: "M-005", name: "Mars Colony Expansion Cargo", status: "queued", vehicles: 3, progress: 0, priority: "critical" },
  { id: "M-006", name: "Emergency Evacuation Drill — Titan Base", status: "queued", vehicles: 4, progress: 0, priority: "critical" },
  { id: "M-007", name: "LEO Station Crew Rotation", status: "completed", vehicles: 2, progress: 100, priority: "medium" },
  { id: "M-008", name: "Deep Space Relay Deployment", status: "in-progress", vehicles: 1, progress: 61, priority: "low" },
];

export const TELEMETRY_HISTORY = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(i).padStart(2, "0")}:00`,
  activeVehicles: Math.floor(Math.random() * 4) + 6,
  avgVelocity: Math.floor(Math.random() * 15000) + 20000,
  fuelConsumption: Math.floor(Math.random() * 400) + 800,
  passengers: Math.floor(Math.random() * 80) + 120,
}));

export const ALERTS = [
  { id: 1, type: "warning" as const, message: "HX-003 fuel below 25% — holding orbit for emergency dock", time: "2 min ago" },
  { id: 2, type: "critical" as const, message: "HX-012 fuel critical — priority docking clearance requested", time: "5 min ago" },
  { id: 3, type: "info" as const, message: "Mission M-007 LEO crew rotation completed successfully", time: "12 min ago" },
  { id: 4, type: "warning" as const, message: "Solar flare warning — all vehicles adjust shielding", time: "18 min ago" },
  { id: 5, type: "info" as const, message: "HX-005 Starliner Echo boarding — 128 passengers manifested", time: "25 min ago" },
  { id: 6, type: "critical" as const, message: "HX-010 Pioneer — contact lost in asteroid belt", time: "31 min ago" },
  { id: 7, type: "warning" as const, message: "HX-008 hull temp exceeding 200°C — Venus approach nominal", time: "40 min ago" },
  { id: 8, type: "info" as const, message: "HX-004 Pathfinder passed 2M km mark — Jupiter flyby on schedule", time: "55 min ago" },
];
