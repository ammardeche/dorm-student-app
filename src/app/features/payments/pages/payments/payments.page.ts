import { Component, computed, inject, signal } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular';

// CHANGE 1: we also import PaymentsQuery (the type of the query we send to the server)
import type { PaymentsQuery, PaymentStatus } from '../../../../core/models';
import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { LoadingStateComponent } from '../../../../shared/ui/loading-state/loading-state.component';
import { NoConnectionComponent } from '../../../../shared/ui/no-connection/no-connection.component';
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
    NoConnectionComponent,
  ],
})
export class PaymentsPage {
  EMPTY_TEXTS: EmptyTexts = {
    Pending: 'No pending payments',
    Overdue: 'No overdue payments',
    Paid: 'No paid payments yet',
  };

  // NOTE: these counters still count only the loaded items.
  // They are wrong for big lists. We fix them in step C (counters from the summary).
  protected readonly options = computed<SegmentOption<'All' | PaymentStatus>[]>(() => {
    const summary = this.summary();

    if (summary === null) {
      return [
        { value: 'All', label: 'All' },
        { value: 'Pending', label: 'Pending' },
        { value: 'Overdue', label: 'Overdue' },
        { value: 'Paid', label: 'Paid' },
      ];
    }
    return [
      { value: 'All', label: 'All', count: summary.pendingCount + summary.overdueCount + summary.paidCount },
      { value: 'Pending', label: 'Pending', count: summary.pendingCount },
      { value: 'Overdue', label: 'Overdue', count: summary.overdueCount },
      { value: 'Paid', label: 'Paid', count: summary.paidCount },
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
  protected readonly firstLoad = computed(() => this.loading() && !this.paymentService.loadedOnce());
  protected readonly offline = this.paymentService.offline;
  protected readonly pagination = this.paymentService.pagination;
  protected readonly loadMoreError = this.paymentService.loadMoreError;
  // payments
  protected readonly payments = this.paymentService.payments;

  // payment summary
  protected readonly summary = this.paymentService.paymentSummary;

  // the selected tab
  protected readonly filter = signal<'All' | PaymentStatus>('All');

  // CHANGE 2: DELETED the `filtered` computed.
  // The server now sends only the payments of the selected tab,
  // so the phone must not filter again.

  // count of payments shown
  protected readonly countText = signal<number>(0);
  // CHANGE 3: it counts payments() now, because filtered() does not exist anymore
  protected readonly visibleCount = computed(() => this.payments().length);

  // payment year
  protected readonly heading = computed(() => {
    const list = this.payments();

    if (!list.length) {
      return 'No Payments';
    }

    // update this in the future, this is only for the mvp version
    const year = list[0].paymentYear;

    return `All payments ${year}`;
  });

  // CHANGE 4: ONE place that turns the tab into a server query.
  // 'All' -> {} (no status key). Other tabs -> { status: 'Overdue' } etc.
  private queryFor(value: 'All' | PaymentStatus): PaymentsQuery {
    return value === 'All' ? {} : { status: value };
  }

  ionViewWillEnter(): void {
    this.reload();
  }

  private reload(): void {
    this.paymentService.loadPayments(this.queryFor(this.filter()));
    this.paymentService.loadPaymentSummary();
  }

  protected retry(): void {
    this.reload();
  }

  protected loadMore(): void {
    // no change: the service remembers the last query (lastQuery)
    this.paymentService.loadMore();
  }

  protected onFilterChange(value: 'All' | PaymentStatus): void {
    this.filter.set(value);
    this.paymentService.loadPayments(this.queryFor(value));
  }
}
