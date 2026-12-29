import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { AppNotification, NotificationType } from '../../../../core/models';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago-pipe';
import { type IconName, IconComponent } from '../../../../shared/ui/icon/icon.component';

interface NotificationLook {
  icon: IconName;
  tone: string;
}

const AMBER = 'bg-pending-bg text-pending';
const INDIGO = 'bg-app-primary-soft text-app-primary';
const GREEN = 'bg-paid-bg text-paid';
const RED = 'bg-overdue-bg text-overdue';

const NOTIFICATION_LOOKS: Record<NotificationType, NotificationLook> = {
  GeneralAnnouncement: { icon: 'megaphone', tone: INDIGO },
  PaymentReminder: { icon: 'card', tone: AMBER },
  PaymentDueToday: { icon: 'card', tone: AMBER },
  OverduePayment: { icon: 'alert', tone: RED },
  CheckInReminder: { icon: 'calendar', tone: GREEN },
  LeaveConfirmation: { icon: 'calendar', tone: GREEN },
  StudentLeavingSoon: { icon: 'calendar', tone: GREEN },
};
@Component({
  selector: 'app-recent-notifications',
  templateUrl: './recent-notifications.component.html',
  styleUrls: ['./recent-notifications.component.scss'],
  imports: [RouterLink, IconComponent, TimeAgoPipe],
})
export class RecentNotificationsComponent {
  readonly notifications = input.required<AppNotification[]>();

  protected readonly looks = NOTIFICATION_LOOKS;
  constructor() {}
}
