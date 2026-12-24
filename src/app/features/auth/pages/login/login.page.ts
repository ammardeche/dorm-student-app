import { Component, inject, signal } from '@angular/core';
import { FormsModule, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';
import { finalize } from 'rxjs';

import { AuthService } from '../../../../core/auth/auth.service';
import { AlertComponent } from '../../../../shared/ui/alert/alert/alert.component';
import { TextFieldComponent } from '../../../../shared/ui/text-field/text-field/text-field.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
  imports: [IonButton, IonContent, AlertComponent, TextFieldComponent, FormsModule, ReactiveFormsModule],
})
export class LoginPage {
  // *
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);

  protected readonly form = this.fb.group({
    studentNumber: ['', Validators.required],
    password: ['', Validators.required],
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected submit(): void {
    // TODO (you):
    // 1. If the form is invalid: markAllAsTouched() and stop.
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // 2. loading = true, clear the old error, disable the form.
    this.loading.set(true);
    const { studentNumber, password } = this.form.getRawValue();
    // 3. Call AuthService.login(...) (your RxJS task). Use finalize() to stop loading.
    this.authService
      .login(studentNumber, password)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
        },
        error: () => this.errorMessage.set('Invalid student number or password.'),
      });

    // MVP: there is no real login yet, so the button goes straight to Home
  }
}
