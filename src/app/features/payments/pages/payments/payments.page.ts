import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrl: './payments.page.scss',
  imports: [IonContent, PageHeaderComponent],
})
export class PaymentsPage {}
