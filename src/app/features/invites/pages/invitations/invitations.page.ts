import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-invitations',
  templateUrl: './invitations.page.html',
  styleUrl: './invitations.page.scss',
  imports: [RouterLink, IonButton, IonContent, PageHeaderComponent],
})
export class InvitationsPage {}
