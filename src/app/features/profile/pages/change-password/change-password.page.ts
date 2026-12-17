import { Component } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrl: './change-password.page.scss',
  imports: [IonButton, IonContent, TextFieldComponent, PageHeaderComponent],
})
export class ChangePasswordPage {}
