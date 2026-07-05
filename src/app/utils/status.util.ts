import { FlightStatus } from '../models/flight.model';

export interface StatusMeta {
  label: string;
  className: string; // matches a .status-* CSS class
}

const STATUS_META: Record<FlightStatus, StatusMeta> = {
  Scheduled: { label: 'Scheduled', className: 'status-scheduled' },
  Active: { label: 'Active', className: 'status-active' },
  Delayed: { label: 'Delayed', className: 'status-delayed' },
  Arrived: { label: 'Arrived', className: 'status-arrived' },
  Cancelled: { label: 'Cancelled', className: 'status-cancelled' },
};

export function statusMeta(status: FlightStatus): StatusMeta {
  return STATUS_META[status];
}

export const ALL_STATUSES: FlightStatus[] = ['Scheduled', 'Active', 'Delayed', 'Arrived', 'Cancelled'];
