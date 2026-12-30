import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton } from '@ionic/angular';

import { EmptyStateComponent } from '../../../../shared/ui/empty-state/empty-state.component';
import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

@Component({
  imports: [Icon3dComponent, RouterLink, IonButton, EmptyStateComponent],
  selector: 'app-reports-empty',
  templateUrl: './reports-empty.component.html',
  host: { class: 'block pt-10' },
})
export class ReportsEmptyComponent {}
