import { interpolatePosition, bearing } from './geo.util';
import { Airport } from '../models/flight.model';

const ORIGIN: Airport = { code: 'AAA', name: 'A', city: 'A', lat: 0, lon: 0 };
const DEST: Airport = { code: 'BBB', name: 'B', city: 'B', lat: 10, lon: 10 };

describe('geo.util', () => {
  it('interpolatePosition returns the origin at progress 0', () => {
    expect(interpolatePosition(ORIGIN, DEST, 0)).toEqual({ lat: 0, lon: 0 });
  });

  it('interpolatePosition returns the destination at progress 1', () => {
    expect(interpolatePosition(ORIGIN, DEST, 1)).toEqual({ lat: 10, lon: 10 });
  });

  it('interpolatePosition returns the midpoint at progress 0.5', () => {
    expect(interpolatePosition(ORIGIN, DEST, 0.5)).toEqual({ lat: 5, lon: 5 });
  });

  it('interpolatePosition clamps out-of-range progress', () => {
    expect(interpolatePosition(ORIGIN, DEST, 1.5)).toEqual({ lat: 10, lon: 10 });
    expect(interpolatePosition(ORIGIN, DEST, -1)).toEqual({ lat: 0, lon: 0 });
  });

  it('bearing returns a value between 0 and 360', () => {
    const b = bearing({ lat: 0, lon: 0 }, { lat: 10, lon: 10 });
    expect(b).toBeGreaterThanOrEqual(0);
    expect(b).toBeLessThan(360);
  });
});
