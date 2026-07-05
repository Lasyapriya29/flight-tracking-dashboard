import { Flight } from '../models/flight.model';
import { airport } from './airports.data';

/** Builds an ISO timestamp offset from "now" by the given number of minutes. */
function offset(minutes: number): string {
  return new Date(Date.now() + minutes * 60_000).toISOString();
}

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'FL-001', flightNumber: 'UA123', callsign: 'UAL123', aircraftType: 'Boeing 787-9',
    registration: 'N12961', origin: airport('JFK'), destination: airport('LHR'),
    status: 'Active', estimatedDeparture: offset(-95), estimatedArrival: offset(280),
    altitudeFt: 38000, speedKts: 486, heading: 62, progress: 0.42, gate: 'B12'
  },
  {
    id: 'FL-002', flightNumber: 'DL456', callsign: 'DAL456', aircraftType: 'Airbus A330-300',
    registration: 'N814NW', origin: airport('ATL'), destination: airport('CDG'),
    status: 'Active', estimatedDeparture: offset(-150), estimatedArrival: offset(210),
    altitudeFt: 36000, speedKts: 471, heading: 48, progress: 0.58, gate: 'F5'
  },
  {
    id: 'FL-003', flightNumber: 'AA789', callsign: 'AAL789', aircraftType: 'Boeing 777-200',
    registration: 'N754AN', origin: airport('LAX'), destination: airport('HND'),
    status: 'Active', estimatedDeparture: offset(-210), estimatedArrival: offset(120),
    altitudeFt: 40000, speedKts: 502, heading: 298, progress: 0.71, gate: 'TBIT-4'
  },
  {
    id: 'FL-004', flightNumber: 'BA201', callsign: 'BAW201', aircraftType: 'Airbus A350-1000',
    registration: 'G-XWBC', origin: airport('LHR'), destination: airport('JFK'),
    status: 'Delayed', estimatedDeparture: offset(65), estimatedArrival: offset(545),
    altitudeFt: 0, speedKts: 0, heading: 270, progress: 0, gate: 'A9', delayMinutes: 70
  },
  {
    id: 'FL-005', flightNumber: 'EK112', callsign: 'UAE112', aircraftType: 'Airbus A380-800',
    registration: 'A6-EOU', origin: airport('DXB'), destination: airport('SFO'),
    status: 'Active', estimatedDeparture: offset(-320), estimatedArrival: offset(40),
    altitudeFt: 41000, speedKts: 512, heading: 315, progress: 0.87, gate: 'C3'
  },
  {
    id: 'FL-006', flightNumber: 'SQ25', callsign: 'SIA25', aircraftType: 'Airbus A350-900ULR',
    registration: '9V-SGA', origin: airport('SIN'), destination: airport('JFK'),
    status: 'Active', estimatedDeparture: offset(-480), estimatedArrival: offset(60),
    altitudeFt: 39000, speedKts: 495, heading: 340, progress: 0.9, gate: '13'
  },
  {
    id: 'FL-007', flightNumber: 'QF12', callsign: 'QFA12', aircraftType: 'Airbus A380-800',
    registration: 'VH-OQI', origin: airport('SYD'), destination: airport('LAX'),
    status: 'Delayed', estimatedDeparture: offset(40), estimatedArrival: offset(880),
    altitudeFt: 0, speedKts: 0, heading: 90, progress: 0, gate: '18', delayMinutes: 45
  },
  {
    id: 'FL-008', flightNumber: 'LH441', callsign: 'DLH441', aircraftType: 'Airbus A340-600',
    registration: 'D-AIHE', origin: airport('FRA'), destination: airport('ORD'),
    status: 'Active', estimatedDeparture: offset(-140), estimatedArrival: offset(90),
    altitudeFt: 37000, speedKts: 468, heading: 285, progress: 0.63, gate: 'B22'
  },
  {
    id: 'FL-009', flightNumber: 'AF22', callsign: 'AFR22', aircraftType: 'Boeing 777-300ER',
    registration: 'F-GSQK', origin: airport('CDG'), destination: airport('MIA'),
    status: 'Scheduled', estimatedDeparture: offset(85), estimatedArrival: offset(605),
    altitudeFt: 0, speedKts: 0, heading: 250, progress: 0, gate: 'K34'
  },
  {
    id: 'FL-010', flightNumber: 'WN789', callsign: 'SWA789', aircraftType: 'Boeing 737-800',
    registration: 'N8329B', origin: airport('DEN'), destination: airport('SEA'),
    status: 'Active', estimatedDeparture: offset(-50), estimatedArrival: offset(30),
    altitudeFt: 34000, speedKts: 445, heading: 312, progress: 0.65, gate: 'C15'
  },
  {
    id: 'FL-011', flightNumber: 'AC880', callsign: 'ACA880', aircraftType: 'Boeing 787-8',
    registration: 'C-GHPQ', origin: airport('YYZ'), destination: airport('AMS'),
    status: 'Arrived', estimatedDeparture: offset(-460), estimatedArrival: offset(-25),
    altitudeFt: 0, speedKts: 0, heading: 55, progress: 1, gate: 'D7'
  },
  {
    id: 'FL-012', flightNumber: 'JL5', callsign: 'JAL5', aircraftType: 'Boeing 777-300ER',
    registration: 'JA744J', origin: airport('HND'), destination: airport('ORD'),
    status: 'Arrived', estimatedDeparture: offset(-610), estimatedArrival: offset(-15),
    altitudeFt: 0, speedKts: 0, heading: 40, progress: 1, gate: 'M9'
  },
  {
    id: 'FL-013', flightNumber: 'LA800', callsign: 'LAN800', aircraftType: 'Boeing 787-9',
    registration: 'CC-BGO', origin: airport('GRU'), destination: airport('JFK'),
    status: 'Delayed', estimatedDeparture: offset(20), estimatedArrival: offset(500),
    altitudeFt: 0, speedKts: 0, heading: 10, progress: 0, gate: '22', delayMinutes: 55
  },
  {
    id: 'FL-014', flightNumber: 'AI102', callsign: 'AIC102', aircraftType: 'Boeing 777-300ER',
    registration: 'VT-ALJ', origin: airport('DEL'), destination: airport('JFK'),
    status: 'Active', estimatedDeparture: offset(-380), estimatedArrival: offset(85),
    altitudeFt: 38000, speedKts: 488, heading: 320, progress: 0.78, gate: 'T3-12'
  },
  {
    id: 'FL-015', flightNumber: '6E205', callsign: 'IGO205', aircraftType: 'Airbus A320neo',
    registration: 'VT-IZC', origin: airport('HYD'), destination: airport('DEL'),
    status: 'Arrived', estimatedDeparture: offset(-140), estimatedArrival: offset(-15),
    altitudeFt: 0, speedKts: 0, heading: 340, progress: 1, gate: '4'
  },
  {
    id: 'FL-016', flightNumber: 'UA88', callsign: 'UAL88', aircraftType: 'Boeing 767-300ER',
    registration: 'N657UA', origin: airport('ORD'), destination: airport('DFW'),
    status: 'Cancelled', estimatedDeparture: offset(-10), estimatedArrival: offset(150),
    altitudeFt: 0, speedKts: 0, heading: 210, progress: 0, gate: 'G8'
  },
  {
    id: 'FL-017', flightNumber: 'B6318', callsign: 'JBU318', aircraftType: 'Airbus A321neo',
    registration: 'N4023J', origin: airport('BOS'), destination: airport('MIA'),
    status: 'Active', estimatedDeparture: offset(-70), estimatedArrival: offset(40),
    altitudeFt: 35000, speedKts: 452, heading: 195, progress: 0.6, gate: 'C21'
  },
  {
    id: 'FL-018', flightNumber: 'AS712', callsign: 'ASA712', aircraftType: 'Boeing 737-900',
    registration: 'N296AK', origin: airport('SEA'), destination: airport('DEN'),
    status: 'Scheduled', estimatedDeparture: offset(50), estimatedArrival: offset(200),
    altitudeFt: 0, speedKts: 0, heading: 120, progress: 0, gate: 'N4'
  },
  {
    id: 'FL-019', flightNumber: 'F91201', callsign: 'FDX1201', aircraftType: 'Boeing 767-300F',
    registration: 'N127FE', origin: airport('MIA'), destination: airport('DFW'),
    status: 'Active', estimatedDeparture: offset(-40), estimatedArrival: offset(75),
    altitudeFt: 33000, speedKts: 440, heading: 285, progress: 0.35, gate: 'CARGO-2'
  },
  {
    id: 'FL-020', flightNumber: 'VS45', callsign: 'VIR45', aircraftType: 'Airbus A350-1000',
    registration: 'G-VLUX', origin: airport('LHR'), destination: airport('ATL'),
    status: 'Scheduled', estimatedDeparture: offset(115), estimatedArrival: offset(600),
    altitudeFt: 0, speedKts: 0, heading: 260, progress: 0, gate: 'A5'
  },
];
