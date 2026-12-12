import { Component, output } from '@angular/core';
import { IonButton } from '@ionic/angular';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';

@Component({
  imports: [IonButton, IconComponent, EmptyStateComponent],
  selector: 'app-home-error',
  templateUrl: './home-error.component.html',
})
export class HomeErrorComponent {
  readonly retry = output();
}
