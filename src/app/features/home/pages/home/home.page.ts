import { Component, DestroyRef, inject, signal } from '@angular/core';
import { IonContent } from '@ionic/angular';

import type { AppNotification, Payment, PaymentSummary, Reservation } from '../../../../core/models';
import { BalanceCardComponent } from '../../components/balance-card/balance-card.component';
import { HomeHeaderComponent } from '../../components/home-header/home-header.component';
import { HomeNoStayComponent } from '../../components/home-no-stay/home-no-stay.component';
import type { HomeState } from '../../components/home-skeleton/HomeState';
import { OverdueBannerComponent } from '../../components/overdue-banner/overdue-banner.component';
import { QuickActionsComponent } from '../../components/quick-actions/quick-actions.component';
import { RecentNotificationsComponent } from '../../components/recent-notifications/recent-notifications.component';
import { StayCardComponent } from '../../components/stay-card/stay-card.component';
import { HomeErrorComponent } from '../../components/home-error/home-error.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [
    IonContent,
    HomeHeaderComponent,
    OverdueBannerComponent,
    BalanceCardComponent,
    StayCardComponent,
    QuickActionsComponent,
    RecentNotificationsComponent,
    HomeNoStayComponent,
    HomeErrorComponent
],
})
export class HomePage {
  private readonly destroyRef = inject(DestroyRef);

  protected readonly state = signal<HomeState>('ready');
  protected readonly overduePayment: Payment = {
    id: 1,
    amount: 590,
    receiptNumber: 'R-001',
    paymentDate: '2026-11-15',
    dueDate: '2026-11-15',
    status: 'Overdue',
    method: null,
    note: null,
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: null,
    paymentMonth: 11,
    paymentYear: 2026,
    daysLate: 24,
    receivedBy: null,
    reservation: null,
  };

  protected readonly summary: PaymentSummary = {
    totalPaid: 590,
    totalPending: 590,
    pendingCount: 1,
    overdueCount: 1,
    totalOverdue: 590,
    totalExpected: 1770,
    remainingBalance: 1180,
  };

  protected readonly nextPayment: Payment = {
    ...this.overduePayment,
    id: 2,
    status: 'Pending',
    dueDate: '2026-12-15',
    paymentMonth: 12,
    daysLate: 0,
  };

  protected readonly reservation: Reservation = {
    id: 1,
    type: 'StudentStay',
    status: 'Active',
    checkIn: '2026-10-01T00:00:00Z',
    checkOut: null,
    rateSnapshot: 590,
    totalAmount: 1770,
    room: { id: 1, roomNumber: 204, floorNumber: 2 },
    student: null,
    guest: null,
    invitation: null,
    payments: [],
  };

  protected readonly notifications: AppNotification[] = [
    {
      id: 1,
      title: 'Payment reminder',
      message: 'Please pay your November rent at reception.',
      type: 'PaymentReminder',
      isRead: false,
      createdAt: '2026-12-12T08:00:00Z',
      readAt: null,
      sender: null,
    },
    {
      id: 2,
      title: 'Kitchen maintenance',
      message: 'Floor 2 kitchen is closed Thursday 10:00–14:00.',
      type: 'GeneralAnnouncement',
      isRead: false,
      createdAt: '2026-12-11T09:00:00Z',
      readAt: null,
      sender: null,
    },
    {
      id: 3,
      title: 'Room inspection',
      message: 'Inspection of floor 2 rooms on 12 December.',
      type: 'CheckInReminder',
      isRead: true,
      createdAt: '2026-12-03T09:00:00Z',
      readAt: '2026-12-03T10:00:00Z',
      sender: null,
    },
  ];
}
