import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IconComponent, type IconName } from '../../../../shared/ui/icon/icon.component';

interface QuickAction {
  label: string;
  icon: IconName;
  route: string;
}

const QUICK_ACTIONS: readonly QuickAction[] = [
  { label: 'Invite guest', icon: 'user-plus', route: '/tabs/more/invites' },
  { label: 'Report issue', icon: 'wrench', route: '/tabs/more/profile/reports/create-report' },
  { label: 'Receipts', icon: 'receipt', route: '/tabs/payments' },
  { label: 'Profile', icon: 'user', route: '/tabs/more/profile' },
];
@Component({
  selector: 'app-quick-actions',
  templateUrl: './quick-actions.component.html',
  styleUrls: ['./quick-actions.component.scss'],
  imports: [RouterLink, IconComponent],
})
export class QuickActionsComponent {
  protected readonly actions = QUICK_ACTIONS;
  constructor() {}
}
