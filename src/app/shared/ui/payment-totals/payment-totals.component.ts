import { Component, input } from '@angular/core';

import { MoneyPipe } from '../../pipes/money-pipe';

@Component({
  imports: [MoneyPipe],
  selector: 'app-payment-totals',
  templateUrl: './payment-totals.component.html',
  host: { class: 'grid grid-cols-3 gap-2 border-t border-[#334155] pt-3.5' },
})
export class PaymentTotalsComponent {
  readonly paid = input.required<number>();
  readonly pending = input.required<number>();
  readonly overdue = input.required<number>();
  readonly pendingCount = input(0);
  readonly overdueCount = input(0);
}
