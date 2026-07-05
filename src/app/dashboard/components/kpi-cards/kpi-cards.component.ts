import { Component } from '@angular/core';
import { FlightService } from '../../../services/flight.service';

@Component({
  selector: 'app-kpi-cards',
  templateUrl: './kpi-cards.component.html',
  styleUrls: ['./kpi-cards.component.scss'],
})
export class KpiCardsComponent {
  readonly kpis$ = this.flightService.kpis$;

  constructor(private readonly flightService: FlightService) {}
}
