import { Component } from '@angular/core';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';

@Component({
  imports: [EmptyStateComponent],
  selector: 'app-notifications-empty',
  templateUrl: './notifications-empty.component.html',
  host: { class: 'block pt-10' },
})
export class NotificationsEmptyComponent {}
