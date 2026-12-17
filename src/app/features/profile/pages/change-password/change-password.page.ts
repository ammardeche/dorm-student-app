import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrl: './change-password.page.scss',
  imports: [RouterLink, IonButton, IonContent, TextFieldComponent, PageHeaderComponent],
})
export class ChangePasswordPage {}
