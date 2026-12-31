import { Component, input } from '@angular/core';

import type { Reservation } from '../../../../core/models';

@Component({
  imports: [],
  selector: 'app-stay-hero',
  templateUrl: './stay-hero.component.html',
})
export class StayHeroComponent {
  readonly reservation = input.required<Reservation>();
}
