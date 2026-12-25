import { Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonSpinner, IonButton } from '@ionic/angular';

import type { PaymentStatus, PaymentSummary } from '../../../../core/models';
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
export class PaymentsPage {
  private readonly paymentService = inject(PaymentService);
  protected readonly summary = SUMMARY;

  protected readonly loading = this.paymentService.loading;
  protected readonly error = this.paymentService.error;
  protected readonly payments = this.paymentService.payments;

  // filter payment
  protected readonly filter = signal<'All' | PaymentStatus>('All');
  protected readonly filtered = computed(() => {
    const list = this.payments();
    const current = this.filter();

    if (current === 'All') {
      return list;
    }
    return list.filter((p) => p.status == current);
  });

  // count filtred paymnet
  protected readonly countText = signal<number>(0);
  protected readonly visibleCount = computed(() => this.filtered().length);
  // payment year
  protected readonly heading = computed(() => {
    const list = this.payments();

    if (!list.length) {
      return 'No Payments';
    }

    // update this in the futur this is only for the mvp version
    const year = list[0].paymentYear;

    return `All payments ${year}`;
  });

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

  ionViewWillEnter(): void {
    this.paymentService.load();
  }

  // 3. new method, under ngOnInit
  protected retry(): void {
    this.paymentService.load();
  }
}
