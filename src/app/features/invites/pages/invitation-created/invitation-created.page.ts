import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

@Component({
  selector: 'app-invitation-created',
  templateUrl: './invitation-created.page.html',
  styleUrl: './invitation-created.page.scss',
  imports: [Icon3dComponent, RouterLink, IonButton, IonContent],
})
export class InvitationCreatedPage {}
