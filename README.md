# AeroOps — Flight Tracking Dashboard

A responsive flight-tracking dashboard for aviation operations personnel, built with **Angular 16**, **TypeScript**, **RxJS**, and **Leaflet**.

## Features

- **Interactive Leaflet map** with 20 mocked flights, dark "radar room" basemap, marker clustering, and airport markers.
- **Route visualization** — selecting a flight highlights its route (flown + remaining segments), drops origin/destination markers, and fits the map to the route.
- **Flight details panel** — flight number, callsign, aircraft type, registration, origin/destination, status, estimated departure/arrival, altitude, speed, gate, and delay.
- **Operations KPI cards** — Total, Active, Delayed, and Arrived flight counts, updated live from the flight list.
- **Search & filters** (Angular Reactive Forms) — search by callsign/flight number, filter by status, origin airport, and destination airport, all combined via RxJS.
- **Responsive layout** for desktop and tablet, with keyboard-focus styles and `prefers-reduced-motion` support.

## Tech stack

- Angular 16 (NgModules, lazy-loaded `DashboardModule` via the Router)
- Reactive Forms for the filter toolbar
- RxJS (`BehaviorSubject`/`combineLatest`) in `FlightService` for shared, reactive state
- Leaflet + Leaflet.markercluster for the map
- SCSS design tokens for the dark aviation-ops theme

## Getting started

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Build

```bash
npm run build
```

Output is written to `dist/flight-tracking-dashboard`.

## Project structure

```
src/app/
  models/flight.model.ts          Flight, Airport, FlightStatus types
  data/                            Mock airports + 20 mock flights
  services/flight.service.ts      Shared RxJS state: flights, filters, selection, KPIs
  utils/                           Geo interpolation/bearing + status color helpers
  dashboard/                       Lazy-loaded feature module
    dashboard.component.*         Page shell (topbar, KPI row, map + sidebar grid)
    components/
      flight-map/                 Leaflet map, markers, clustering, route polyline
      kpi-cards/                  KPI summary cards
      flight-list/                Filtered, selectable flight list
      flight-details/             Selected flight detail panel
      flight-filters/             Reactive-form search & filter toolbar
```

## Notes on mock data

All flight and airport data is static, defined in `src/app/data/`. Flight "current position" for in-air flights is linearly interpolated between origin and destination using each flight's `progress` field — swap `interpolatePosition` in `utils/geo.util.ts` for a great-circle calculation, and point `FlightService` at a real API, to move this from mock to live data.
