import type { IsoDateString, PageQuery } from './common.model';
import type { NotificationType } from './enums.model';

/**
 * Named AppNotification because `Notification` is already a built-in browser type.
 * GET /api/app/MyNotifications
 */
export interface AppNotification {
  id: number;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: IsoDateString;
  readAt: IsoDateString | null;
  /** null = no sender info. The name is "System" when the app sent it. */
  sender: NotificationSender | null;
}

export interface NotificationSender {
  id: string;
  name: string;
}

export interface NotificationsQuery extends PageQuery {
  isRead?: boolean;
}
