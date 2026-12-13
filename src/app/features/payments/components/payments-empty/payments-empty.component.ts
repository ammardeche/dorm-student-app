import { Component } from '@angular/core';

import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';

@Component({
  imports: [EmptyStateComponent, MoneyPipe],
  selector: 'app-payments-empty',
  templateUrl: './payments-empty.component.html',
  host: { class: 'block pt-10' },
})
export class PaymentsEmptyComponent {}
