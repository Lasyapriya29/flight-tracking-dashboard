import { Airport, FlightPosition } from '../models/flight.model';

/**
 * Interpolates a position along the straight line between two airports.
 * Good enough for a mock-data dashboard; a production system would use
 * great-circle interpolation.
 */
export function interpolatePosition(origin: Airport, destination: Airport, progress: number): FlightPosition {
  const t = Math.min(1, Math.max(0, progress));
  return {
    lat: origin.lat + (destination.lat - origin.lat) * t,
    lon: origin.lon + (destination.lon - origin.lon) * t,
  };
}

/** Initial bearing in degrees (0-360) from point a to point b. */
export function bearing(a: FlightPosition, b: FlightPosition): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const dLon = toRad(b.lon - a.lon);
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}
