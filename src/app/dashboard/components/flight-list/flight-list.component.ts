import { Component } from '@angular/core';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { Flight } from '../../../models/flight.model';
import { FlightService } from '../../../services/flight.service';
import { statusMeta } from '../../../utils/status.util';

@Component({
  selector: 'app-flight-list',
  templateUrl: './flight-list.component.html',
  styleUrls: ['./flight-list.component.scss'],
})
export class FlightListComponent {
  readonly statusMeta = statusMeta;

  readonly rows$ = combineLatest([
    this.flightService.filteredFlights$,
    this.flightService.selectedFlightId$,
  ]).pipe(map(([flights, selectedId]) => ({ flights, selectedId })));

  constructor(private readonly flightService: FlightService) {}

  select(flight: Flight): void {
    this.flightService.selectFlight(flight.id);
  }

  trackById(_index: number, flight: Flight): string {
    return flight.id;
  }
}
