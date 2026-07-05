export type FlightStatus = 'Scheduled' | 'Active' | 'Delayed' | 'Arrived' | 'Cancelled';

export interface Airport {
  code: string;      // IATA code
  name: string;
  city: string;
  lat: number;
  lon: number;
}

export interface Flight {
  id: string;
  flightNumber: string;      // e.g. UA123
  callsign: string;          // e.g. UAL123
  aircraftType: string;      // e.g. Boeing 737-800
  registration: string;      // tail number
  origin: Airport;
  destination: Airport;
  status: FlightStatus;
  estimatedDeparture: string; // ISO datetime
  estimatedArrival: string;   // ISO datetime
  altitudeFt: number;
  speedKts: number;
  heading: number;            // degrees, 0-359
  progress: number;           // 0-1, position along route (for Active flights)
  gate?: string;
  delayMinutes?: number;
}

export interface FlightPosition {
  lat: number;
  lon: number;
}
