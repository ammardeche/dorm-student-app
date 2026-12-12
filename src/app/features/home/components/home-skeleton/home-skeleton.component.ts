import { Component } from '@angular/core';

@Component({
  selector: 'app-home-skeleton',
  templateUrl: './home-skeleton.component.html',
  styleUrls: ['./home-skeleton.component.scss'],
  imports: [],
  host: {
    class: 'flex flex-col gap-5',
    'aria-busy': 'true',
    'aria-label': 'Loading your dashboard',
  },
})
export class HomeSkeletonComponent {
  protected readonly quickActions = [0, 1, 2, 3];

  constructor() {}
}
