import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { ReportTimelineComponent } from '../../components/report-timeline/report-timeline.component';

@Component({
  selector: 'app-report-detail',
  templateUrl: './report-detail.page.html',
  styleUrl: './report-detail.page.scss',
  imports: [IonContent, ReportTimelineComponent, PageHeaderComponent],
})
export class ReportDetailPage {}
