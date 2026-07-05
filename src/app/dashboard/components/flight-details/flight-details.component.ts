import { Component } from '@angular/core';
import { FlightService } from '../../../services/flight.service';
import { statusMeta } from '../../../utils/status.util';

@Component({
  selector: 'app-flight-details',
  templateUrl: './flight-details.component.html',
  styleUrls: ['./flight-details.component.scss'],
})
export class FlightDetailsComponent {
  readonly statusMeta = statusMeta;
  readonly selectedFlight$ = this.flightService.selectedFlight$;

  constructor(private readonly flightService: FlightService) {}

  close(): void {
    this.flightService.selectFlight(null);
  }

  formatTime(iso: string): string {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
}
