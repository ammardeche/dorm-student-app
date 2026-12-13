import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Payment } from '../../../../core/models';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-overdue-banner',
  templateUrl: './overdue-banner.component.html',
  imports: [RouterLink, IconComponent],
})
export class OverdueBannerComponent {
  readonly payment = input.required<Payment>();

  protected readonly title = computed(() => 'Rent is overdue');

  protected readonly details = computed(
    () => `${String(this.payment().amount)} zł · ${String(this.payment().daysLate)} days late`,
  );
}
