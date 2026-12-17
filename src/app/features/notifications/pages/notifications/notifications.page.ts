import { Component, signal } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import {
  type SegmentOption,
  SegmentedControlComponent,
} from '../../../../shared/ui/segmented-control/segmented-control.component';
import { NotificationsEmptyComponent } from '../../components/notifications-empty/notifications-empty.component';

type Filter = 'all' | 'unread';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrl: './notifications.page.scss',
  imports: [IonContent, SegmentedControlComponent, PageHeaderComponent, NotificationsEmptyComponent],
})
export class NotificationsPage {
  // TODO (you): the counts and the filtered list come from the real data
  protected readonly options: readonly SegmentOption<Filter>[] = [
    { value: 'all', label: 'All', count: 5 },
    { value: 'unread', label: 'Unread', count: 2 },
  ];
  protected readonly filter = signal<Filter>('all');
  protected readonly notification = signal<boolean>(false);
}
