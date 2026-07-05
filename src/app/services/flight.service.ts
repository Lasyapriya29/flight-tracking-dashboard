import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Flight, FlightStatus } from '../models/flight.model';
import { MOCK_FLIGHTS } from '../data/mock-flights.data';
import { AIRPORTS } from '../data/airports.data';

export interface FlightFilters {
  search: string;
  status: FlightStatus | 'All';
  origin: string | 'All';
  destination: string | 'All';
}

const DEFAULT_FILTERS: FlightFilters = {
  search: '',
  status: 'All',
  origin: 'All',
  destination: 'All',
};

@Injectable({ providedIn: 'root' })
export class FlightService {
  private readonly flightsSubject = new BehaviorSubject<Flight[]>(MOCK_FLIGHTS);
  private readonly filtersSubject = new BehaviorSubject<FlightFilters>(DEFAULT_FILTERS);
  private readonly selectedFlightIdSubject = new BehaviorSubject<string | null>(null);

  readonly flights$: Observable<Flight[]> = this.flightsSubject.asObservable();
  readonly filters$: Observable<FlightFilters> = this.filtersSubject.asObservable();
  readonly selectedFlightId$: Observable<string | null> = this.selectedFlightIdSubject.asObservable();

  /** All airports referenced anywhere in the dataset, sorted by code. */
  readonly airports = [...AIRPORTS].sort((a, b) => a.code.localeCompare(b.code));

  /** Flights after search + status + origin + destination filters are applied. */
  readonly filteredFlights$: Observable<Flight[]> = combineLatest([this.flights$, this.filters$]).pipe(
    map(([flights, filters]) => this.applyFilters(flights, filters))
  );

  readonly selectedFlight$: Observable<Flight | undefined> = combineLatest([
    this.flights$,
    this.selectedFlightId$,
  ]).pipe(map(([flights, id]) => flights.find(f => f.id === id)));

  readonly kpis$: Observable<{ total: number; active: number; delayed: number; arrived: number }> =
    this.flights$.pipe(
      map(flights => ({
        total: flights.length,
        active: flights.filter(f => f.status === 'Active').length,
        delayed: flights.filter(f => f.status === 'Delayed').length,
        arrived: flights.filter(f => f.status === 'Arrived').length,
      }))
    );

  updateFilters(patch: Partial<FlightFilters>): void {
    this.filtersSubject.next({ ...this.filtersSubject.value, ...patch });
  }

  resetFilters(): void {
    this.filtersSubject.next(DEFAULT_FILTERS);
  }

  selectFlight(id: string | null): void {
    this.selectedFlightIdSubject.next(id);
  }

  getFlightById(id: string): Flight | undefined {
    return this.flightsSubject.value.find(f => f.id === id);
  }

  private applyFilters(flights: Flight[], filters: FlightFilters): Flight[] {
    const search = filters.search.trim().toLowerCase();
    return flights.filter(f => {
      const matchesSearch =
        !search ||
        f.callsign.toLowerCase().includes(search) ||
        f.flightNumber.toLowerCase().includes(search);
      const matchesStatus = filters.status === 'All' || f.status === filters.status;
      const matchesOrigin = filters.origin === 'All' || f.origin.code === filters.origin;
      const matchesDestination = filters.destination === 'All' || f.destination.code === filters.destination;
      return matchesSearch && matchesStatus && matchesOrigin && matchesDestination;
    });
  }
}
