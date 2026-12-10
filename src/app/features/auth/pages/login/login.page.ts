import { Component, inject, signal } from '@angular/core';
import {
  FormGroup,
  FormGroupName,
  FormsModule,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonContent, IonButton } from '@ionic/angular';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';
import { AlertComponent } from '../../../../shared/ui/alert/alert/alert.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  imports: [IonButton, IonContent, AlertComponent, TextFieldComponent, FormsModule, ReactiveFormsModule],
})
export class LoginPage {
  // *
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    studentNumber: ['', Validators.required],
    password: ['', Validators.required],
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected submit(): void {
    // TODO (you):
    // 1. If the form is invalid: markAllAsTouched() and stop.
    // 2. loading = true, clear the old error, disable the form.
    // 3. Call AuthService.login(...) (your RxJS task). Use finalize() to stop loading.
    // 4. Success: navigate to '/tabs/home' with replaceUrl.
    //    Error: set errorMessage (for example 'Invalid student number or password.').
  }
}
