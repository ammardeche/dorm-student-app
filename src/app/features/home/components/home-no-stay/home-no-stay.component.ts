import { Component } from '@angular/core';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';

@Component({
  imports: [IconComponent, EmptyStateComponent],
  selector: 'app-home-no-stay',
  templateUrl: './home-no-stay.component.html',
  host: { class: 'flex flex-col gap-5' },
})
export class HomeNoStayComponent {}
