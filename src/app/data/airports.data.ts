import { Airport } from '../models/flight.model';

export const AIRPORTS: Airport[] = [
  { code: 'JFK', name: 'John F. Kennedy Intl', city: 'New York', lat: 40.6413, lon: -73.7781 },
  { code: 'LAX', name: 'Los Angeles Intl', city: 'Los Angeles', lat: 33.9416, lon: -118.4085 },
  { code: 'ORD', name: "O'Hare Intl", city: 'Chicago', lat: 41.9742, lon: -87.9073 },
  { code: 'ATL', name: 'Hartsfield-Jackson Intl', city: 'Atlanta', lat: 33.6407, lon: -84.4277 },
  { code: 'DFW', name: 'Dallas/Fort Worth Intl', city: 'Dallas', lat: 32.8998, lon: -97.0403 },
  { code: 'DEN', name: 'Denver Intl', city: 'Denver', lat: 39.8561, lon: -104.6737 },
  { code: 'SFO', name: 'San Francisco Intl', city: 'San Francisco', lat: 37.6213, lon: -122.3790 },
  { code: 'SEA', name: 'Seattle-Tacoma Intl', city: 'Seattle', lat: 47.4502, lon: -122.3088 },
  { code: 'MIA', name: 'Miami Intl', city: 'Miami', lat: 25.7959, lon: -80.2870 },
  { code: 'BOS', name: 'Logan Intl', city: 'Boston', lat: 42.3656, lon: -71.0096 },
  { code: 'LHR', name: 'Heathrow', city: 'London', lat: 51.4700, lon: -0.4543 },
  { code: 'CDG', name: 'Charles de Gaulle', city: 'Paris', lat: 49.0097, lon: 2.5479 },
  { code: 'FRA', name: 'Frankfurt am Main', city: 'Frankfurt', lat: 50.0379, lon: 8.5622 },
  { code: 'AMS', name: 'Schiphol', city: 'Amsterdam', lat: 52.3105, lon: 4.7683 },
  { code: 'DXB', name: 'Dubai Intl', city: 'Dubai', lat: 25.2532, lon: 55.3657 },
  { code: 'HND', name: 'Haneda', city: 'Tokyo', lat: 35.5494, lon: 139.7798 },
  { code: 'SIN', name: 'Changi', city: 'Singapore', lat: 1.3644, lon: 103.9915 },
  { code: 'SYD', name: 'Kingsford Smith', city: 'Sydney', lat: -33.9399, lon: 151.1753 },
  { code: 'YYZ', name: 'Toronto Pearson', city: 'Toronto', lat: 43.6777, lon: -79.6248 },
  { code: 'GRU', name: 'Guarulhos Intl', city: 'Sao Paulo', lat: -23.4356, lon: -46.4731 },
  { code: 'HYD', name: 'Rajiv Gandhi Intl', city: 'Hyderabad', lat: 17.2403, lon: 78.4294 },
  { code: 'DEL', name: 'Indira Gandhi Intl', city: 'Delhi', lat: 28.5562, lon: 77.1000 },
];

export function airport(code: string): Airport {
  const a = AIRPORTS.find(x => x.code === code);
  if (!a) { throw new Error(`Unknown airport code: ${code}`); }
  return a;
}
