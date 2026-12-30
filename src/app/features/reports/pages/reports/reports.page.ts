import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrl: './reports.page.scss',
  imports: [Icon3dComponent, RouterLink, IonButton, IonContent, PageHeaderComponent, InfoNoteComponent],
})
export class ReportsPage {}
