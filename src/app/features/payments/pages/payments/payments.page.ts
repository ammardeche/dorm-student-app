import { Component, computed, signal } from '@angular/core';
import { IonContent } from '@ionic/angular';

import type { Payment, PaymentStatus, PaymentSummary } from '../../../../core/models';
import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import {
  SegmentedControlComponent,
  type SegmentOption,
} from '../../../../shared/ui/segmented-control/segmented-control.component';
import { PaymentRowComponent } from '../../components/payment-row/payment-row.component';
import { PaymentsEmptyComponent } from '../../components/payments-empty/payments-empty.component';
import { PaymentsSummaryComponent } from '../../components/payments-summary/payments-summary.component';

const PAYMENTS: Payment[] = [
  {
    id: 3,
    amount: 590,
    receiptNumber: 'R-003',
    paymentDate: '2026-12-15',
    dueDate: '2026-12-15',
    status: 'Pending',
    method: null,
    note: null,
    createdAt: '2026-12-01T00:00:00Z',
    updatedAt: null,
    paymentMonth: 12,
    paymentYear: 2026,
    daysLate: 0,
    receivedBy: null,
    reservation: null,
  },
  {
    id: 2,
    amount: 590,
    receiptNumber: 'R-002',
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
  },
  {
    id: 1,
    amount: 590,
    receiptNumber: 'R-001',
    paymentDate: '2026-10-09',
    dueDate: '2026-10-15',
    status: 'Paid',
    method: 'BankTransfer',
    note: null,
    createdAt: '2026-10-01T00:00:00Z',
    updatedAt: '2026-10-09T00:00:00Z',
    paymentMonth: 10,
    paymentYear: 2026,
    daysLate: 0,
    receivedBy: null,
    reservation: null,
  },
];

const SUMMARY: PaymentSummary = {
  totalPaid: 2420,
  totalPending: 680,
  pendingCount: 1,
  overdueCount: 1,
  totalOverdue: 500,
  totalExpected: 3600,
  remainingBalance: 1180,
};

@Component({
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrl: './payments.page.scss',
  imports: [
    IonContent,
    PageHeaderComponent,
    PaymentsSummaryComponent,
    SegmentedControlComponent,
    PaymentRowComponent,
    InfoNoteComponent,
    PaymentsEmptyComponent,
  ],
})
export class PaymentsPage {
  protected readonly summary = SUMMARY;
  protected readonly filtered = computed(() => this.payments());
  protected readonly filter = signal<'All' | PaymentStatus>('All');
  protected readonly countText = signal<number>(3);
  protected readonly heading = signal<string>('All payment 2026');

  protected readonly payments = signal<Payment[]>(PAYMENTS);
  protected readonly options = computed<SegmentOption<'All' | PaymentStatus>[]>(() => {
    const list = this.payments();
    const count = (status: PaymentStatus) => list.filter((p) => p.status === status).length;

    return [
      { value: 'All', label: 'All', count: list.length },
      { value: 'Pending', label: 'Pending', count: count('Pending') },
      { value: 'Overdue', label: 'Overdue', count: count('Overdue') },
      { value: 'Paid', label: 'Paid', count: count('Paid') },
    ];
  });
}
