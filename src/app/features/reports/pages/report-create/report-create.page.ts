import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton, IonModal } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';

@Component({
  selector: 'app-report-create',
  templateUrl: './report-create.page.html',
  styleUrl: './report-create.page.scss',
  imports: [RouterLink, IonModal, IonButton, IonContent, TextFieldComponent, PageHeaderComponent],
})
export class ReportCreatePage {
  protected readonly sheetOpen = signal(false);

  protected openSheet(): void {
    this.sheetOpen.set(true);
  }

  protected closeSheet(): void {
    this.sheetOpen.set(false);
  }
}
