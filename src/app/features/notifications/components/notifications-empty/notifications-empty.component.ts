import { Component } from '@angular/core';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';
import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

@Component({
  imports: [Icon3dComponent, EmptyStateComponent],
  selector: 'app-notifications-empty',
  templateUrl: './notifications-empty.component.html',
  host: { class: 'block pt-10' },
})
export class NotificationsEmptyComponent {}
