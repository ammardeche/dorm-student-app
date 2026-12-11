import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { BalanceCardComponent } from '../../components/balance-card/balance-card.component';
import { HomeHeaderComponent } from '../../components/home-header/home-header.component';
import { OverdueBannerComponent } from '../../components/overdue-banner/overdue-banner.component';
import { QuickActionsComponent } from '../../components/quick-actions/quick-actions.component';
import { RecentNotificationsComponent } from '../../components/recent-notifications/recent-notifications.component';
import { StayCardComponent } from '../../components/stay-card/stay-card.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [
    IonContent,
    HomeHeaderComponent,
    OverdueBannerComponent,
    BalanceCardComponent,
    StayCardComponent,
    QuickActionsComponent,
    RecentNotificationsComponent,
  ],
})
export class HomePage {}
