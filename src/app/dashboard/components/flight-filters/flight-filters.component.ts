import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { Airport } from '../../../models/flight.model';
import { FlightService } from '../../../services/flight.service';
import { ALL_STATUSES } from '../../../utils/status.util';

@Component({
  selector: 'app-flight-filters',
  templateUrl: './flight-filters.component.html',
  styleUrls: ['./flight-filters.component.scss'],
})
export class FlightFiltersComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();

  readonly statuses = ALL_STATUSES;
  readonly airports: Airport[] = this.flightService.airports;

  readonly form = this.fb.group({
    search: [''],
    status: ['All'],
    origin: ['All'],
    destination: ['All'],
  });

  constructor(private readonly fb: FormBuilder, private readonly flightService: FlightService) {}

  ngOnInit(): void {
    this.form.valueChanges
      .pipe(debounceTime(150), distinctUntilChanged((a, b) => JSON.stringify(a) === JSON.stringify(b)), takeUntil(this.destroy$))
      .subscribe(value => {
        this.flightService.updateFilters({
          search: value.search ?? '',
          status: (value.status as any) ?? 'All',
          origin: (value.origin as any) ?? 'All',
          destination: (value.destination as any) ?? 'All',
        });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  clear(): void {
    this.form.reset({ search: '', status: 'All', origin: 'All', destination: 'All' });
  }
}
