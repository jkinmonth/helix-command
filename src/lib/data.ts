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

export const TELEMETRY_HISTORY = [
  { time: "00:00", activeVehicles: 7, avgVelocity: 24200, fuelConsumption: 920, passengers: 142 },
  { time: "01:00", activeVehicles: 6, avgVelocity: 22800, fuelConsumption: 870, passengers: 128 },
  { time: "02:00", activeVehicles: 6, avgVelocity: 21500, fuelConsumption: 840, passengers: 121 },
  { time: "03:00", activeVehicles: 7, avgVelocity: 23100, fuelConsumption: 890, passengers: 135 },
  { time: "04:00", activeVehicles: 8, avgVelocity: 25400, fuelConsumption: 960, passengers: 158 },
  { time: "05:00", activeVehicles: 8, avgVelocity: 26800, fuelConsumption: 1010, passengers: 164 },
  { time: "06:00", activeVehicles: 9, avgVelocity: 28200, fuelConsumption: 1080, passengers: 178 },
  { time: "07:00", activeVehicles: 10, avgVelocity: 31400, fuelConsumption: 1150, passengers: 192 },
  { time: "08:00", activeVehicles: 9, avgVelocity: 29800, fuelConsumption: 1100, passengers: 186 },
  { time: "09:00", activeVehicles: 10, avgVelocity: 32100, fuelConsumption: 1180, passengers: 198 },
  { time: "10:00", activeVehicles: 9, avgVelocity: 30500, fuelConsumption: 1120, passengers: 190 },
  { time: "11:00", activeVehicles: 8, avgVelocity: 28900, fuelConsumption: 1060, passengers: 175 },
  { time: "12:00", activeVehicles: 8, avgVelocity: 27200, fuelConsumption: 1000, passengers: 168 },
  { time: "13:00", activeVehicles: 9, avgVelocity: 29600, fuelConsumption: 1090, passengers: 182 },
  { time: "14:00", activeVehicles: 10, avgVelocity: 33200, fuelConsumption: 1200, passengers: 204 },
  { time: "15:00", activeVehicles: 9, avgVelocity: 31800, fuelConsumption: 1160, passengers: 195 },
  { time: "16:00", activeVehicles: 8, avgVelocity: 28400, fuelConsumption: 1040, passengers: 172 },
  { time: "17:00", activeVehicles: 8, avgVelocity: 26900, fuelConsumption: 980, passengers: 160 },
  { time: "18:00", activeVehicles: 7, avgVelocity: 25100, fuelConsumption: 940, passengers: 148 },
  { time: "19:00", activeVehicles: 7, avgVelocity: 24600, fuelConsumption: 910, passengers: 140 },
  { time: "20:00", activeVehicles: 8, avgVelocity: 26200, fuelConsumption: 970, passengers: 155 },
  { time: "21:00", activeVehicles: 7, avgVelocity: 24800, fuelConsumption: 930, passengers: 145 },
  { time: "22:00", activeVehicles: 7, avgVelocity: 23500, fuelConsumption: 880, passengers: 132 },
  { time: "23:00", activeVehicles: 6, avgVelocity: 22100, fuelConsumption: 850, passengers: 125 },
];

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
