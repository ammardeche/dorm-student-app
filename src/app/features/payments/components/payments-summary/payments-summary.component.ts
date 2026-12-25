import { Component, input } from '@angular/core';

import type { PaymentSummary } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { PaymentTotalsComponent } from '../../../../shared/ui/payment-totals/payment-totals.component';

@Component({
  imports: [MoneyPipe, PaymentTotalsComponent],
  selector: 'app-payments-summary',
  templateUrl: './payments-summary.component.html',
  host: { class: 'block rounded-[22px] bg-[#0F172A] px-5 py-[18px] text-white' },
})
export class PaymentsSummaryComponent {
  readonly summary = input.required<PaymentSummary | null>();
}
