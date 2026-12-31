import { Component, computed, input } from '@angular/core';

import type { ReservationRoom } from '../../../core/models';

const ROOMS_PER_FLOOR = 10;
const TOTAL_FLOORS = 8; // the API does not send this yet

@Component({
  imports: [],
  selector: 'app-detail-list',
  templateUrl: './detail-list.component.html',
})
export class DetailListComponent {
  readonly room = input.required<ReservationRoom>();

  protected readonly totalFloors = TOTAL_FLOORS;
  protected readonly floor = computed(() => this.room().floorNumber);
  protected readonly yourRoom = computed(() => this.room().roomNumber);

  // floor 2 -> 201 ... 210
  protected readonly rooms = computed(() => {
    const first = this.floor() * 100 + 1;
    return Array.from({ length: ROOMS_PER_FLOOR }, (_, i) => first + i);
  });
}
