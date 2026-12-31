import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { DetailListComponent } from '../../../../shared/ui/detail-list/detail-list.component';
import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';
import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { InfoTileComponent } from '../../../../shared/ui/info-tile/info-tile.component';
import { LoadingStateComponent } from '../../../../shared/ui/loading-state/loading-state.component';
import { NoConnectionComponent } from '../../../../shared/ui/no-connection/no-connection.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { StayHeroComponent } from '../../components/stay-hero/stay-hero.component';
import { ReservationService } from '../../reservation.service';

@Component({
  selector: 'app-stay',
  templateUrl: './stay.page.html',
  styleUrl: './stay.page.scss',
  imports: [
    IonButton,
    Icon3dComponent,
    RouterLink,
    IonContent,
    InfoTileComponent,
    StayHeroComponent,
    PageHeaderComponent,
    DetailListComponent,
    EmptyStateComponent,
    NoConnectionComponent,
    LoadingStateComponent,
  ],
})
export class StayPage {
  private readonly reservationService = inject(ReservationService);

  private readonly reservation = this.reservationService.reservation;
  // state
  private readonly loading = this.reservationService.loading;
  private readonly error = this.reservationService.error;
  private readonly offline = this.reservationService.offline;
  private readonly loadedOnce = this.reservationService.loadedOnce;

  protected readonly firstLoad = computed(() => this.loading() && !this.loadedOnce());

  private readonly dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  private readonly moneyFormat = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' });

  ionViewWillEnter(): void {
    this.reservationService.loadActiveReservation();
  }

  protected retry(): void {
    this.reservationService.loadActiveReservation();
  }

  protected formatDate(iso: string): string {
    return this.dateFormat.format(new Date(iso));
  }

  protected formatMoney(value: number): string {
    return this.moneyFormat.format(value);
  }
}
