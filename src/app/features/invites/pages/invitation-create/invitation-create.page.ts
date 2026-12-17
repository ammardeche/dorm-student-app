import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonModal } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';

@Component({
  selector: 'app-invitation-create',
  templateUrl: './invitation-create.page.html',
  styleUrl: './invitation-create.page.scss',
  imports: [RouterLink, IonModal, IonButton, IonContent, TextFieldComponent, PageHeaderComponent],
})
export class InvitationCreatePage {
  protected readonly sheetOpen = signal(false);

  protected openSheet(): void {
    this.sheetOpen.set(true);
  }

  protected closeSheet(): void {
    this.sheetOpen.set(false);
  }
}
