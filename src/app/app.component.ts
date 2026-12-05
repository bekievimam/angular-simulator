import { Component } from '@angular/core';
import './training';
import { Collection } from '../Collection';
import { Color } from '../Color';
import { tourLocations, tourParticipantCounts } from './tour-options';
import type { TourLocation } from './tour-options';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyName = 'Румтибет';
  menuOpen = false;
  hasTourDate = false;
  readonly locations: TourLocation[];
  readonly participantCounts: number[];

  constructor() {
    this.saveLastVisit();
    this.incrementVisitCount();

    const locations = new Collection<TourLocation>();
    locations.open(tourLocations);
    this.locations = locations.getAll();

    const participants = new Collection<number>();
    participants.open(tourParticipantCounts);
    this.participantCounts = participants.getAll();
  }

  isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  saveLastVisit(): void {
    const lastVisit = new Date();
    localStorage.setItem('lastVisit', lastVisit.toISOString());
  }

  incrementVisitCount(): void {
    const savedCount = localStorage.getItem('visitCount');
    const currentCount = Number(savedCount);
    const nextCount = currentCount + 1;
    localStorage.setItem('visitCount', String(nextCount));
  }
}
