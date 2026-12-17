import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';

@Component({
  imports: [RouterLink, IonButton, EmptyStateComponent],
  selector: 'app-reports-empty',
  templateUrl: './reports-empty.component.html',
  host: { class: 'block pt-10' },
})
export class ReportsEmptyComponent {}
