import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { DetailListComponent } from '../../../../shared/ui/detail-list/detail-list.component';
import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { InfoTileComponent } from '../../../../shared/ui/info-tile/info-tile.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { StayHeroComponent } from '../../components/stay-hero/stay-hero.component';
import { ReservationService } from '../../reservation.service';

@Component({
  selector: 'app-stay',
  templateUrl: './stay.page.html',
  styleUrl: './stay.page.scss',
  imports: [
    Icon3dComponent,
    RouterLink,
    IonContent,
    InfoTileComponent,
    StayHeroComponent,
    PageHeaderComponent,
    DetailListComponent,
    JsonPipe,
  ],
})
export class StayPage {
  private readonly reservationService = inject(ReservationService);

  private readonly reservation = this.reservationService.reservation;
  // state
  private readonly loading = this.reservationService.loading;
  private readonly error = this.reservationService.error;

  ionViewWillEnter(): void {
    this.reservationService.loadActiveReservation();
  }
}
