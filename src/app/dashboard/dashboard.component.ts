import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  now = new Date();

  constructor() {
    setInterval(() => (this.now = new Date()), 1000 * 30);
  }
}
