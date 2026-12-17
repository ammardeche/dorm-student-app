import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-past-stay',
  templateUrl: './past-stay.page.html',
  styleUrls: ['./past-stay.page.scss'],
  imports: [IonContent, CommonModule, FormsModule, PageHeaderComponent],
})
export class PastStayPage {
  constructor() {}
}
