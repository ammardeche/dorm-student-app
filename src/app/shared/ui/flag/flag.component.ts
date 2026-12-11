import { Component, input } from '@angular/core';

@Component({
  selector: 'app-flag',
  templateUrl: './flag.component.html',
  styleUrls: ['./flag.component.scss'],
  imports: [],
})
export class FlagComponent {
  readonly code = input.required<'pl' | 'en'>();
}
