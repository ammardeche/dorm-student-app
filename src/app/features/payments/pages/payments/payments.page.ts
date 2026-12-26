import { Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular';

import type { PaymentStatus } from '../../../../core/models';
import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { LoadingStateComponent } from '../../../../shared/ui/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import {
  SegmentedControlComponent,
  type SegmentOption,
} from '../../../../shared/ui/segmented-control/segmented-control.component';
import { PaymentRowComponent } from '../../components/payment-row/payment-row.component';
import { PaymentsEmptyComponent } from '../../components/payments-empty/payments-empty.component';
import { PaymentsSummaryComponent } from '../../components/payments-summary/payments-summary.component';
import { PaymentService } from '../../payment.service';

type EmptyTexts = Record<PaymentStatus, string>;

@Component({
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrl: './payments.page.scss',
  imports: [
    IonButton,
    IonContent,
    PageHeaderComponent,
    PaymentsSummaryComponent,
    SegmentedControlComponent,
    PaymentRowComponent,
    InfoNoteComponent,
    PaymentsEmptyComponent,
    LoadingStateComponent,
  ],
})
export class PaymentsPage {
  EMPTY_TEXTS: EmptyTexts = {
    Pending: 'No pending payments',
    Overdue: 'No overdue payments',
    Paid: 'No paid payments yet',
  };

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

  protected readonly emptyText = computed(() => {
    const current = this.filter();

    if (current === 'All') {
      return 'No payments';
    }
    return this.EMPTY_TEXTS[current];
  });

  private readonly paymentService = inject(PaymentService);

  // state
  protected readonly loading = this.paymentService.loading;
  protected readonly error = this.paymentService.error;
  protected readonly hasMore = this.paymentService.hasMore;
  protected readonly loadingMore = this.paymentService.loadingMore;

  protected readonly pagination = this.paymentService.pagination;

  // payments
  protected readonly payments = this.paymentService.payments;

  // payment summary
  protected readonly summary = this.paymentService.paymentSummary;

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

  ionViewWillEnter(): void {
    this.paymentService.loadPayments();
    this.paymentService.loadPaymentSummary();
  }

  // 3. new method, under ngOnInit
  protected retry(): void {
    this.paymentService.loadPayments();
  }

  protected loadMore(): void {
    this.paymentService.loadMore();
  }
}
