import type { OnInit } from '@angular/core';
import { Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonSpinner, IonButton } from '@ionic/angular';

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
import { PaymentService } from '../../payment.service';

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
    IonButton,
    IonSpinner,
    IonContent,
    PageHeaderComponent,
    PaymentsSummaryComponent,
    SegmentedControlComponent,
    PaymentRowComponent,
    InfoNoteComponent,
    PaymentsEmptyComponent,
  ],
})
export class PaymentsPage implements OnInit {
  private readonly paymentService = inject(PaymentService);
  protected readonly summary = SUMMARY;
  protected readonly filtered = computed(() => this.payments());
  protected readonly filter = signal<'All' | PaymentStatus>('All');
  protected readonly countText = signal<number>(3);
  protected readonly heading = signal<string>('All payment 2026');

  protected readonly loading = this.paymentService.loading;
  protected readonly error = this.paymentService.error;
  protected readonly payments = this.paymentService.payments;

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

  ngOnInit(): void {
    this.paymentService.load();
  }

  // 3. new method, under ngOnInit
  protected retry(): void {
    this.paymentService.load();
  }
}
