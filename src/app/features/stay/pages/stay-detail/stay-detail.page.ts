import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';

import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-stay-detail',
  templateUrl: './stay-detail.page.html',
  styleUrls: ['./stay-detail.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, InfoNoteComponent, PageHeaderComponent],
})
export class StayDetailPage {
  constructor() {}
}
