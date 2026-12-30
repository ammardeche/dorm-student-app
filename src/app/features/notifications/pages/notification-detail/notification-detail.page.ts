import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-notification-detail',
  templateUrl: './notification-detail.page.html',
  styleUrls: ['./notification-detail.page.scss'],
  imports: [Icon3dComponent, RouterLink, IonContent, CommonModule, FormsModule, PageHeaderComponent],
})
export class NotificationDetailPage {
  constructor() {}
}
