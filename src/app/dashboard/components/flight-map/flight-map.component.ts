import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import * as L from 'leaflet';
import 'leaflet.markercluster';
import { Subject, combineLatest } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { Flight } from '../../../models/flight.model';
import { FlightService } from '../../../services/flight.service';
import { interpolatePosition } from '../../../utils/geo.util';
import { AIRPORTS } from '../../../data/airports.data';

const STATUS_HEX: Record<Flight['status'], string> = {
  Scheduled: '#7c8db0',
  Active: '#2dd9c8',
  Delayed: '#f5a623',
  Arrived: '#34d399',
  Cancelled: '#ff5c7a',
};

@Component({
  selector: 'app-flight-map',
  templateUrl: './flight-map.component.html',
  styleUrls: ['./flight-map.component.scss'],
})
export class FlightMapComponent implements AfterViewInit, OnDestroy {
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef<HTMLDivElement>;

  private readonly destroy$ = new Subject<void>();
  private map!: L.Map;
  private clusterGroup!: L.MarkerClusterGroup;
  private airportLayer!: L.LayerGroup;
  private routeLayer!: L.LayerGroup;
  private readonly markersById = new Map<string, L.Marker>();

  readonly legend: { label: string; color: string }[] = Object.entries(STATUS_HEX).map(([label, color]) => ({
    label,
    color,
  }));

  constructor(private readonly flightService: FlightService) {}

  ngAfterViewInit(): void {
    this.initMap();
    this.renderAirports();

    combineLatest([this.flightService.filteredFlights$, this.flightService.selectedFlightId$])
      .pipe(takeUntil(this.destroy$))
      .subscribe(([flights, selectedId]) => this.renderFlights(flights, selectedId));

    this.flightService.selectedFlight$.pipe(takeUntil(this.destroy$)).subscribe(flight => this.focusFlight(flight));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.map?.remove();
  }

  recenter(): void {
    this.map.setView([20, 10], 2.2);
  }

  private initMap(): void {
    this.map = L.map(this.mapContainer.nativeElement, {
      center: [25, 10],
      zoom: 2.2,
      zoomControl: true,
      worldCopyJump: true,
      minZoom: 2,
      maxBounds: [
        [-85, -Infinity],
        [85, Infinity],
      ],
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(this.map);

    this.clusterGroup = L.markerClusterGroup({
      maxClusterRadius: 45,
      spiderfyOnMaxZoom: true,
      iconCreateFunction: cluster =>
        L.divIcon({
          html: `<div class="cluster-icon">${cluster.getChildCount()}</div>`,
          className: 'cluster-icon-wrapper',
          iconSize: [34, 34],
        }),
    });
    this.map.addLayer(this.clusterGroup);

    this.airportLayer = L.layerGroup().addTo(this.map);
    this.routeLayer = L.layerGroup().addTo(this.map);
  }

  private renderAirports(): void {
    AIRPORTS.forEach(airport => {
      const marker = L.circleMarker([airport.lat, airport.lon], {
        radius: 3,
        color: '#5f7096',
        weight: 1,
        fillColor: '#0a0f1c',
        fillOpacity: 0.9,
      }).bindTooltip(`${airport.code} &middot; ${airport.city}`, { direction: 'top', offset: [0, -2] });
      this.airportLayer.addLayer(marker);
    });
  }

  private renderFlights(flights: Flight[], selectedId: string | null): void {
    this.clusterGroup.clearLayers();
    this.markersById.clear();

    flights.forEach(flight => {
      const pos = this.positionFor(flight);
      const isSelected = flight.id === selectedId;
      const icon = this.buildIcon(flight, isSelected);
      const marker = L.marker([pos.lat, pos.lon], { icon, riseOnHover: true });

      marker.bindPopup(this.popupHtml(flight), { closeButton: true, className: 'flight-popup' });
      marker.on('click', () => this.flightService.selectFlight(flight.id));

      this.markersById.set(flight.id, marker);
      this.clusterGroup.addLayer(marker);
    });
  }

  private focusFlight(flight: Flight | undefined): void {
    this.routeLayer.clearLayers();
    if (!flight) {
      return;
    }

    const origin: L.LatLngExpression = [flight.origin.lat, flight.origin.lon];
    const destination: L.LatLngExpression = [flight.destination.lat, flight.destination.lon];
    const current = this.positionFor(flight);

    const fullRoute = L.polyline([origin, destination], {
      color: '#3a4a70',
      weight: 2,
      dashArray: '2 8',
      lineCap: 'round',
    });

    const flownRoute = L.polyline([origin, [current.lat, current.lon]], {
      color: STATUS_HEX[flight.status],
      weight: 3,
      opacity: 0.9,
    });

    const originMarker = L.circleMarker(origin, { radius: 5, color: '#e7edf7', weight: 2, fillColor: '#0a0f1c', fillOpacity: 1 }).bindTooltip(
      `Origin &middot; ${flight.origin.code}`
    );
    const destMarker = L.circleMarker(destination, { radius: 5, color: '#e7edf7', weight: 2, fillColor: '#0a0f1c', fillOpacity: 1 }).bindTooltip(
      `Destination &middot; ${flight.destination.code}`
    );

    this.routeLayer.addLayer(fullRoute);
    this.routeLayer.addLayer(flownRoute);
    this.routeLayer.addLayer(originMarker);
    this.routeLayer.addLayer(destMarker);

    const bounds = L.latLngBounds([origin, destination]);
    this.map.fitBounds(bounds, { padding: [80, 80], maxZoom: 6 });

    const marker = this.markersById.get(flight.id);
    marker?.openPopup();
  }

  private positionFor(flight: Flight) {
    if (flight.status === 'Arrived') {
      return { lat: flight.destination.lat, lon: flight.destination.lon };
    }
    if (flight.status === 'Scheduled' || flight.status === 'Delayed' || flight.status === 'Cancelled') {
      return { lat: flight.origin.lat, lon: flight.origin.lon };
    }
    return interpolatePosition(flight.origin, flight.destination, flight.progress);
  }

  private buildIcon(flight: Flight, isSelected: boolean): L.DivIcon {
    const color = STATUS_HEX[flight.status];
    const rotation = flight.status === 'Active' ? flight.heading : 0;
    const size = isSelected ? 30 : 24;

    return L.divIcon({
      className: 'plane-icon-wrapper',
      html: `
        <div class="plane-icon ${isSelected ? 'plane-icon--selected' : ''}" style="--plane-color:${color}">
          <svg width="${size}" height="${size}" viewBox="0 0 24 24" style="transform: rotate(${rotation}deg)">
            <path d="M12 2 L15 10 L22 13 L15 14.5 L14 21 L12 18 L10 21 L9 14.5 L2 13 L9 10 Z" fill="var(--plane-color)" stroke="#0a0f1c" stroke-width="0.5"/>
          </svg>
        </div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2],
    });
  }

  private popupHtml(flight: Flight): string {
    return `
      <div class="flight-popup__body">
        <div class="flight-popup__title">${flight.flightNumber} <span>${flight.callsign}</span></div>
        <div class="flight-popup__row"><b>${flight.origin.code}</b> &rarr; <b>${flight.destination.code}</b></div>
        <div class="flight-popup__row">${flight.origin.city} to ${flight.destination.city}</div>
        <div class="flight-popup__status" style="color:${STATUS_HEX[flight.status]}">${flight.status}</div>
      </div>`;
  }
}
