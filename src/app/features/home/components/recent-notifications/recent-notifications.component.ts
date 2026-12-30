import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { AppNotification, NotificationType } from '../../../../core/models';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago-pipe';
import { type Icon3dName, Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

interface NotificationLook {
  icon: Icon3dName;
  tone: string;
}

const AMBER = 'bg-pending-bg text-pending';
const INDIGO = 'bg-app-primary-soft text-app-primary';
const GREEN = 'bg-paid-bg text-paid';
const RED = 'bg-overdue-bg text-overdue';

const NOTIFICATION_LOOKS: Record<NotificationType, NotificationLook> = {
  GeneralAnnouncement: { icon: 'mega', tone: INDIGO },
  PaymentReminder: { icon: 'pay', tone: AMBER },
  PaymentDueToday: { icon: 'pay', tone: AMBER },
  OverduePayment: { icon: 'warn', tone: RED },
  CheckInReminder: { icon: 'cal', tone: GREEN },
  LeaveConfirmation: { icon: 'cal', tone: GREEN },
  StudentLeavingSoon: { icon: 'cal', tone: GREEN },
};
@Component({
  selector: 'app-recent-notifications',
  templateUrl: './recent-notifications.component.html',
  styleUrls: ['./recent-notifications.component.scss'],
  imports: [RouterLink, Icon3dComponent, TimeAgoPipe],
})
export class RecentNotificationsComponent {
  readonly notifications = input.required<AppNotification[]>();

  protected readonly looks = NOTIFICATION_LOOKS;
  constructor() {}
}
