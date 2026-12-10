import { Component, input, OnInit } from '@angular/core';

@Component({
  selector: 'app-flag',
  templateUrl: './flag.component.html',
  styleUrls: ['./flag.component.scss'],
  imports: [],
})
export class FlagComponent implements OnInit {
  readonly code = input.required<'pl' | 'en'>();

  ngOnInit() {}
}
