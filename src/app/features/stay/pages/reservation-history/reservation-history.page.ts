import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-reservation-history',
  templateUrl: './reservation-history.page.html',
  styleUrls: ['./reservation-history.page.scss'],
  imports: [RouterLink, IonContent, CommonModule, FormsModule, PageHeaderComponent, InfoNoteComponent],
})
export class ReservationHistoryPage {
  constructor() {}
}
