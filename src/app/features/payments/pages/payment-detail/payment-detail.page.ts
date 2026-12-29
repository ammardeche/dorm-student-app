import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

import type { PaymentMethod } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { LoadingStateComponent } from '../../../../shared/ui/loading-state/loading-state.component';
import { NoConnectionComponent } from '../../../../shared/ui/no-connection/no-connection.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { PAYMENT_LOOKS } from '../payments/payment-look';

import { PaymentDetailService } from './payment-detail.service';

interface Fact {
  label: string;
  value: string;
  accent?: boolean; // coloured value (Status, Days late when overdue)
}

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const METHODS: Record<PaymentMethod, string> = {
  Cash: 'Cash',
  Card: 'Card',
  BankTransfer: 'Bank transfer',
};

const DAY_MS = 86_400_000;

/** "2026-12-15T00:00:00" -> "15 Dec 2026" */
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** whole days from a to b (positive when b is later), the time of day is ignored */
function daysBetween(a: Date, b: Date): number {
  const start = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const end = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((end - start) / DAY_MS);
}

/** 1 -> "1 day", 6 -> "6 days" */
function days(n: number): string {
  return n === 1 ? '1 day' : `${String(n)} days`;
}

@Component({
  selector: 'app-payment-detail',
  templateUrl: './payment-detail.page.html',
  imports: [
    IonContent,
    IonButton,
    PageHeaderComponent,
    IconComponent,
    LoadingStateComponent,
    NoConnectionComponent,
    MoneyPipe,
    RouterLink,
  ],
})
export class PaymentDetailPage {
  private readonly paymentDetailService = inject(PaymentDetailService);
  private readonly route = inject(ActivatedRoute);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly looks = PAYMENT_LOOKS;
  protected readonly payment = this.paymentDetailService.payment;
  protected readonly error = this.paymentDetailService.error;
  protected readonly offline = this.paymentDetailService.offline;
  protected readonly loading = this.paymentDetailService.loading;

  constructor() {
    this.paymentDetailService.loadPayment(this.id);
  }

  protected retry(): void {
    this.paymentDetailService.loadPayment(this.id);
  }
  // "December 2026 rent"
  protected readonly period = computed(() => {
    const p = this.payment();
    if (!p) return '';
    return `${MONTHS[p.paymentMonth - 1]} ${String(p.paymentYear)} rent`;
  });

  // one sentence about time; it depends on the status
  protected readonly heroLine = computed(() => {
    const p = this.payment();
    if (!p) return '';

    const due = new Date(p.dueDate);

    switch (p.status) {
      case 'Overdue':
        return `${days(p.daysLate)} late · due ${formatDate(p.dueDate)}`;

      case 'Paid': {
        const early = daysBetween(new Date(p.paymentDate), due);
        const paidOn = `Paid on ${formatDate(p.paymentDate)}`;
        if (early > 0) return `${paidOn}, ${days(early)} before the due date`;
        if (early === 0) return `${paidOn}, on the due date`;
        return `${paidOn}, ${days(-early)} after the due date`;
      }

      case 'Pending': {
        const left = daysBetween(new Date(), due);
        if (left > 0) return `Due in ${days(left)}, on ${formatDate(p.dueDate)}`;
        if (left === 0) return `Due today, ${formatDate(p.dueDate)}`;
        return `Due on ${formatDate(p.dueDate)}`;
      }
    }
  });

  // the rows of the facts card
  protected readonly facts = computed<Fact[]>(() => {
    const p = this.payment();
    if (!p) return [];

    const rows: Fact[] = [
      { label: 'Receipt number', value: p.receiptNumber },
      { label: 'Due date', value: formatDate(p.dueDate) },
      { label: 'Status', value: p.status, accent: true },
    ];

    if (p.status === 'Overdue') {
      rows.push({ label: 'Days late', value: days(p.daysLate), accent: true });
    }
    if (p.status === 'Paid') {
      rows.push({ label: 'Paid on', value: formatDate(p.paymentDate) });
      if (p.method) rows.push({ label: 'Method', value: METHODS[p.method] });
      if (p.receivedBy) rows.push({ label: 'Received by', value: p.receivedBy.fullName });
    }
    if (p.note) {
      rows.push({ label: 'Note', value: p.note });
    }

    return rows;
  });
}
