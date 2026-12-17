import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Reservation } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';

@Component({
  selector: 'app-stay-card',
  templateUrl: './stay-card.component.html',
  styleUrls: ['./stay-card.component.scss'],
  imports: [RouterLink, MoneyPipe],
})
export class StayCardComponent {
  readonly reservation = input.required<Reservation>();

  protected readonly roomNumber = computed(() => String(this.reservation().room?.roomNumber ?? '—'));

  // TODO you: "DS 1 Filon · Floor 2" (building name is not in the model yet)
  protected readonly location = computed(() => 'DS 1 Filon · Floor 2');

  // TODO you: "Student stay since 1 Oct 2026" (from checkIn)
  protected readonly since = computed(() => 'Student stay since 1 Oct 2026');

  // TODO you: "Not set" when checkOut is null, otherwise a formatted date
  protected readonly checkOutLabel = computed(() => 'Not set');
  constructor() {}
}
