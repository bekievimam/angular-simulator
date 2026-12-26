import { Component } from '@angular/core';
import './training';
import { Collection } from '../Collection';
import { Color } from '../Color';
import { tourLocations, tourParticipantCounts } from './tour-options';
import type { TourLocation } from './tour-options';
import {FormsModule} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DatePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss', './tour-offer.scss'],
})
export class AppComponent {
  protected companyName = 'Румтибет';
  protected menuOpen = false;
  protected  hasTourDate = false;
  protected selectedLocation = ''
  protected  selectedDate = ''
  protected selectedParticipantCount = ''
  protected currentDate = new Date() 
  protected clickCount = 0;
  protected showClock = true;
  protected liveText = '';
  protected isLoading = true;

  protected readonly locations: TourLocation[];
  protected readonly participantCounts: number[];

  protected readonly offerBenefitDescription =
    'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.';

  protected readonly offerBenefits = [
    { id: 'guide', title: 'Опытный гид', icon: 'images/offer-guide.svg' },
    { id: 'safety', title: 'Безопасный поход', icon: 'images/offer-safety.svg' },
    { id: 'price', title: 'Лояльные цены', icon: 'images/offer-price.svg' },
  ];

  protected readonly offerPhotos = [
    { src: 'images/offer-river.jpg', alt: 'Чашка чая на фоне бирюзовой реки' },
    { src: 'images/offer-canyon.jpg', alt: 'Путешественник на краю каньона' },
    { src: 'images/offer-snowmobile.jpg', alt: 'Снегоход на заснеженном горном склоне' },
    { src: 'images/offer-valley.jpg', alt: 'Ручей с рыжими берегами в горной долине' },
  ];

    private readonly clockIntervalId
    constructor() {
    this.saveLastVisit();
    this.incrementVisitCount();

    const locations = new Collection<TourLocation>();
    locations.open(tourLocations);
    this.locations = locations.getAll();

    const participants = new Collection<number>();
    participants.open(tourParticipantCounts);
    this.participantCounts = participants.getAll();
    this.clockIntervalId = window.setInterval ( ()=> this.currentDate = new Date(),1000)
    window.setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  
    } 

    ngOnDestroy() { 
    window.clearInterval(this.clockIntervalId) 
    }

    public isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  protected increaseCount(): void {
    this.clickCount += 1;
  }

  protected decreaseCount(): void {
    if (this.clickCount > 0) {
      this.clickCount -= 1;
    }
  }

   private saveLastVisit(): void {
    const lastVisit = new Date();
    localStorage.setItem('lastVisit', lastVisit.toISOString());
  }

  private incrementVisitCount(): void {
    const savedCount = localStorage.getItem('visitCount');
    const currentCount = Number(savedCount);
    const nextCount = currentCount + 1;
    localStorage.setItem('visitCount', String(nextCount));
  }
}
