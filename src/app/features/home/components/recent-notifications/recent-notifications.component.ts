import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { AppNotification, NotificationType } from '../../../../core/models';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago-pipe';
import { type IconName, IconComponent } from '../../../../shared/ui/icon/icon.component';

interface NotificationLook {
  icon: IconName;
  tone: string;
}

const AMBER = 'bg-[#FFF7E6] text-[#B45309]';
const INDIGO = 'bg-[#EEF2FF] text-[#4F46E5]';
const GREEN = 'bg-[#ECFDF5] text-[#047857]';
const RED = 'bg-[#FEF3F2] text-[#D92D20]';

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
