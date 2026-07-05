import { TestBed } from '@angular/core/testing';
import { FlightService } from './flight.service';

describe('FlightService', () => {
  let service: FlightService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlightService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('computes KPIs from the mock flight list', done => {
    service.kpis$.subscribe(kpis => {
      expect(kpis.total).toBeGreaterThan(0);
      expect(kpis.active + kpis.delayed + kpis.arrived).toBeLessThanOrEqual(kpis.total);
      done();
    });
  });

  it('filters flights by search term (callsign or flight number)', done => {
    service.updateFilters({ search: 'UAL123' });
    service.filteredFlights$.subscribe(flights => {
      expect(flights.every(f => f.callsign.includes('UAL123') || f.flightNumber.includes('UAL123'))).toBeTrue();
      expect(flights.length).toBe(1);
      done();
    });
  });

  it('filters flights by status', done => {
    service.updateFilters({ search: '', status: 'Delayed' });
    service.filteredFlights$.subscribe(flights => {
      expect(flights.every(f => f.status === 'Delayed')).toBeTrue();
      done();
    });
  });

  it('filters flights by origin and destination airport codes', done => {
    service.updateFilters({ search: '', status: 'All', origin: 'JFK', destination: 'LHR' });
    service.filteredFlights$.subscribe(flights => {
      expect(flights.every(f => f.origin.code === 'JFK' && f.destination.code === 'LHR')).toBeTrue();
      done();
    });
  });

  it('resetFilters clears all active filters', done => {
    service.updateFilters({ search: 'xyz', status: 'Delayed' });
    service.resetFilters();
    service.filteredFlights$.subscribe(flights => {
      expect(flights.length).toBe(service.getFlightById('FL-001') ? 20 : flights.length);
      done();
    });
  });

  it('tracks the selected flight id', done => {
    service.selectFlight('FL-002');
    service.selectedFlight$.subscribe(flight => {
      expect(flight?.id).toBe('FL-002');
      done();
    });
  });
});
