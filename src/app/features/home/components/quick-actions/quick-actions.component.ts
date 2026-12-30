import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon3dComponent, type Icon3dName } from '../../../../shared/ui/icon-3d/icon-3d.component';

interface QuickAction {
  label: string;
  icon: Icon3dName;
  route: string;
}

const QUICK_ACTIONS: readonly QuickAction[] = [
  { label: 'Invite guest', icon: 'guest', route: '/tabs/more/invites' },
  { label: 'Report issue', icon: 'tool', route: '/tabs/more/profile/reports/create-report' },
  { label: 'Receipts', icon: 'receipt', route: '/tabs/payments' },
  { label: 'Profile', icon: 'user', route: '/tabs/more/profile' },
];
@Component({
  selector: 'app-quick-actions',
  templateUrl: './quick-actions.component.html',
  styleUrls: ['./quick-actions.component.scss'],
  imports: [RouterLink, Icon3dComponent],
})
export class QuickActionsComponent {
  protected readonly actions = QUICK_ACTIONS;
  constructor() {}
}
