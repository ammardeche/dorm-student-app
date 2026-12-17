import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Payment, PaymentSummary } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';

@Component({
  selector: 'app-balance-card',
  templateUrl: './balance-card.component.html',
  styleUrls: ['./balance-card.component.scss'],
  imports: [RouterLink, MoneyPipe],
})
export class BalanceCardComponent {
  readonly summary = input.required<PaymentSummary>();
  readonly nextPayment = input<Payment | null>(null);

  // TODO you: totalPaid / totalExpected * 100 (careful: totalExpected can be 0)
  protected readonly paidPercent = computed(() => 2.3);
  protected readonly pendingPercent = computed(() => 33.3);
  protected readonly overduePercent = computed(() => 33.4);

  // TODO you: "Next: December rent · due 15 Dec"
  protected readonly nextLabel = computed(() => 'Next payment');
  constructor() {}
}
