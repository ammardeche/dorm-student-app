import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-invitation-created',
  templateUrl: './invitation-created.page.html',
  styleUrl: './invitation-created.page.scss',
  imports: [RouterLink, IonButton, IonContent],
})
export class InvitationCreatedPage {}
