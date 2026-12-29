import { Component, output } from '@angular/core';

import { NoConnectionComponent } from '../../../../shared/ui/no-connection/no-connection.component';

@Component({
  imports: [NoConnectionComponent],
  selector: 'app-home-error',
  templateUrl: './home-error.component.html',
})
export class HomeErrorComponent {
  readonly retry = output();
}
