import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AvatarComponent } from '../../../../shared/ui/avatar/avatar.component';
import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

@Component({
  selector: 'app-home-header',
  templateUrl: './home-header.component.html',
  styleUrls: ['./home-header.component.scss'],
  imports: [Icon3dComponent, RouterLink, AvatarComponent],
})
export class HomeHeaderComponent {
  readonly name = input.required<string>();
  readonly unreadCount = input(0);

  // TODO you: greeting by the hour (morning / afternoon / evening)
  protected readonly greeting = computed(() => 'Good evening');

  // TODO you: "9+" when more than 9
  protected readonly badge = computed(() => String(this.unreadCount()));
}
