import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-invitation-detail',
  templateUrl: './invitation-detail.page.html',
  styleUrl: './invitation-detail.page.scss',
  imports: [IonContent, PageHeaderComponent],
})
export class InvitationDetailPage {}
