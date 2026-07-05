import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { FlightMapComponent } from './components/flight-map/flight-map.component';
import { KpiCardsComponent } from './components/kpi-cards/kpi-cards.component';
import { FlightListComponent } from './components/flight-list/flight-list.component';
import { FlightDetailsComponent } from './components/flight-details/flight-details.component';
import { FlightFiltersComponent } from './components/flight-filters/flight-filters.component';

@NgModule({
  declarations: [
    DashboardComponent,
    FlightMapComponent,
    KpiCardsComponent,
    FlightListComponent,
    FlightDetailsComponent,
    FlightFiltersComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, DashboardRoutingModule],
})
export class DashboardModule {}
